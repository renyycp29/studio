
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp, doc, updateDoc, writeBatch, serverTimestamp, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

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

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" | "warning" | "success" } = {
    active: "default",
    completed: "success",
    cancelled: "warning",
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
          toast({ title: "Proyecto Aprobado", description: "El pago ha sido liberado al freelancer.", variant: 'success' });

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
              <CardHeader className="flex flex-row justify-between items-start">
                  <div>
                    <CardTitle className="text-xl font-bold">{contract.projectTitle}</CardTitle>
                     <p className="text-sm text-muted-foreground">
                        ID del Contrato: <span className="font-mono text-xs">{contract.id}</span>
                    </p>
                  </div>
                  <Badge variant={statusVariant[contract.status]} className="capitalize text-base px-4 py-1">{statusText[contract.status]}</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t border-b py-4">
                    <div>
                        <h4 className="font-semibold text-muted-foreground">Freelancer</h4>
                        <p className="text-lg">{contract.freelancerName}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-muted-foreground">Monto Acordado</h4>
                        <p className="text-lg font-bold text-primary">${contract.agreedAmount.toLocaleString()}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-muted-foreground">Fecha de Inicio</h4>
                        <p className="text-lg">{format(contract.createdAt.toDate(), 'dd MMM, yyyy', { locale: es })}</p>
                    </div>
                    {contract.deliveryDate && (
                      <div>
                          <h4 className="font-semibold text-muted-foreground">Fecha de Fin</h4>
                          <p className="text-lg">{format(contract.deliveryDate.toDate(), 'dd MMM, yyyy', { locale: es })}</p>
                      </div>
                    )}
                 </div>
                 {contract.status === 'pending-client-approval' && (
                    <div className="flex flex-wrap gap-2 justify-end pt-4">
                         <Button onClick={() => handleApprove(contract)} size="lg">
                            <Check className="mr-2 h-4 w-4"/>
                            Aprobar y Liberar Pago
                        </Button>
                        <Button onClick={() => handleDispute(contract)} variant="destructive" size="lg">
                            <X className="mr-2 h-4 w-4"/>
                            Reportar Problema
                        </Button>
                    </div>
                 )}
                 {contract.status === 'in-dispute' && (
                     <div className="flex flex-wrap gap-2 justify-end pt-4">
                         <Button onClick={() => handleApprove(contract)} size="lg" variant="default">
                            <Check className="mr-2 h-4 w-4"/>
                            Resolver y Liberar Pago
                        </Button>
                    </div>
                 )}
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
