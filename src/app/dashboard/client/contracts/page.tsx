
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp, doc, updateDoc, writeBatch, serverTimestamp, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Check, X, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface Contract {
  id: string;
  projectTitle: string;
  freelancerName: string;
  agreedAmount: number;
  status: 'active' | 'completed' | 'cancelled' | 'pending-client-approval' | 'in-dispute';
  freelancerId: string;
  projectId: string;
  createdAt: Timestamp;
  deliveryDate?: Timestamp;
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    active: "default",
    completed: "secondary",
    cancelled: "destructive",
    'pending-client-approval': 'outline',
    'in-dispute': 'destructive',
};

const statusText: { [key: string]: string } = {
    active: "Activo",
    completed: "Completado",
    cancelled: "Cancelado",
    'pending-client-approval': 'Pendiente de tu aprobación',
    'in-dispute': 'En disputa',
};


export default function ClientContractsPage() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  const fetchContracts = async (user: User) => {
    setLoading(true);
    try {
        const q = query(collection(db, 'contracts'), where('clientId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const userContracts: Contract[] = [];
        querySnapshot.forEach((doc) => {
            userContracts.push({ id: doc.id, ...doc.data() } as Contract);
        });
        setContracts(userContracts.sort((a, b) => b.createdAt.toDate().getTime() - a.createdAt.toDate().getTime()));
    } catch (error) {
        console.error("Error fetching contracts:", error);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        fetchContracts(user);
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  
  const handleApprove = async (contract: Contract) => {
      const batch = writeBatch(db);
      try {
          // 1. Update contract status
          const contractRef = doc(db, 'contracts', contract.id);
          batch.update(contractRef, { status: 'completed' });

          // 2. Update project status
          const projectRef = doc(db, 'projects', contract.projectId);
          batch.update(projectRef, { status: 'completed' });

          // 3. Find and update invoice status
          const invoicesQuery = query(
              collection(db, 'invoices'),
              where('projectId', '==', contract.projectId),
              where('status', '==', 'pendiente')
          );
          const invoicesSnapshot = await getDocs(invoicesQuery);
          if (!invoicesSnapshot.empty) {
              const invoiceDoc = invoicesSnapshot.docs[0];
              batch.update(invoiceDoc.ref, { status: 'pagada', paidAt: serverTimestamp() });
          }
          
          // 4. Notify freelancer
          const notificationRef = doc(collection(db, 'notifications'));
          batch.set(notificationRef, {
              userId: contract.freelancerId,
              title: "¡Pago Liberado!",
              description: `El cliente ha aprobado el trabajo para "${contract.projectTitle}" y el pago ha sido procesado.`,
              read: false,
              createdAt: serverTimestamp(),
          });
          
          await batch.commit();
          fetchContracts(auth.currentUser!); // Refetch contracts
          toast({ title: "Proyecto Aprobado", description: "El pago ha sido liberado al freelancer." });

      } catch (error) {
          console.error("Error approving project", error);
          toast({ title: "Error", description: "No se pudo aprobar el proyecto.", variant: "destructive" });
      }
  };

  const handleDispute = async (contract: Contract) => {
      const contractRef = doc(db, 'contracts', contract.id);
      const notificationRef = doc(collection(db, 'notifications'));
      const batch = writeBatch(db);

      try {
        batch.update(contractRef, { status: 'in-dispute' });
        batch.set(notificationRef, {
             userId: contract.freelancerId,
            title: "Problema reportado en el proyecto",
            description: `El cliente ha reportado un problema con el proyecto "${contract.projectTitle}". Por favor, contacta al cliente.`,
            read: false,
            createdAt: serverTimestamp(),
        });
        await batch.commit();

        fetchContracts(auth.currentUser!); // Refetch contracts
        toast({ title: "Problema Reportado", description: "Se ha notificado al freelancer. Por favor, inicia una conversación para resolverlo." });

      } catch (error) {
           console.error("Error disputing project", error);
           toast({ title: "Error", description: "No se pudo reportar el problema.", variant: "destructive" });
      }
  };


  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Contratos</h1>
       <div className="space-y-4">
        {contracts.length > 0 ? (
          contracts.map((contract) => (
            <Card key={contract.id}>
              <CardContent className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex-1">
                  <h2 className="font-bold text-lg">{contract.projectTitle}</h2>
                  <p className="text-sm text-muted-foreground">
                    Freelancer: {contract.freelancerName}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Monto acordado: <span className="font-semibold text-primary">${contract.agreedAmount.toLocaleString()}</span>
                  </p>
                   <p className="text-sm text-muted-foreground mt-1">
                    Fecha de inicio: {format(contract.createdAt.toDate(), 'dd MMM, yyyy')}
                  </p>
                   {contract.deliveryDate && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Fecha de fin: {format(contract.deliveryDate.toDate(), 'dd MMM, yyyy')}
                    </p>
                   )}
                </div>
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 w-full md:w-auto">
                    <Badge variant={statusVariant[contract.status]} className="capitalize justify-center h-9">{statusText[contract.status]}</Badge>
                    {contract.status === 'pending-client-approval' && (
                        <div className="flex gap-2">
                             <Button onClick={() => handleApprove(contract)} className="w-full">
                                <Check className="mr-2 h-4 w-4"/>
                                Aprobar y Liberar Pago
                            </Button>
                            <Button onClick={() => handleDispute(contract)} variant="destructive" className="w-full">
                                <X className="mr-2 h-4 w-4"/>
                                Reportar Problema
                            </Button>
                        </div>
                    )}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <h2 className="mt-4 text-xl font-semibold">No tienes contratos activos</h2>
              <p className="mt-2 text-muted-foreground">Cuando aceptes una propuesta, el contrato aparecerá aquí.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
