
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp, doc, updateDoc, writeBatch, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Contract {
  id: string;
  projectTitle: string;
  clientName: string;
  agreedAmount: number;
  status: 'active' | 'completed' | 'cancelled' | 'pending-client-approval' | 'in-dispute';
  clientId: string;
  projectId: string;
  createdAt: Timestamp;
  deliveryDate?: Timestamp;
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" | "warning" | "success" } = {
    active: "default",
    completed: "success",
    cancelled: "warning",
    'pending-client-approval': 'outline',
    'in-dispute': 'destructive'
}

const statusText: { [key: string]: string } = {
    active: "Activo",
    completed: "Completado",
    cancelled: "Cancelado",
    'pending-client-approval': 'Pendiente de aprobación',
    'in-dispute': 'En disputa',
}

export default function FreelancerProjectsPage() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  const fetchContracts = async (user: User) => {
    setLoading(true);
    try {
        const q = query(collection(db, 'contracts'), where('freelancerId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const userContracts: Contract[] = [];
        querySnapshot.forEach((doc) => {
            userContracts.push({ id: doc.id, ...doc.data() } as Contract);
        });
        userContracts.sort((a, b) => b.createdAt.toDate().getTime() - a.createdAt.toDate().getTime());
        setContracts(userContracts);
    } catch (error) {
        console.error("Error fetching contracts:", error);
        toast({ title: "Error", description: "No se pudieron cargar tus proyectos.", variant: "destructive" });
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
  }, [router, toast]);
  
  const handleUpdateStatus = async (contract: Contract, newStatus: Contract['status'], notificationTitle: string, notificationDescription: string) => {
    const batch = writeBatch(db);
    
    try {
        const contractRef = doc(db, 'contracts', contract.id);
        batch.update(contractRef, { status: newStatus });

        if (newStatus === 'cancelled') {
            const invoicesQuery = query(
                collection(db, 'invoices'), 
                where('projectId', '==', contract.projectId),
                where('status', '==', 'pendiente')
            );
            const invoicesSnapshot = await getDocs(invoicesQuery);
            invoicesSnapshot.forEach(invoiceDoc => {
                batch.update(invoiceDoc.ref, { status: 'cancelada' });
            });
        }

        const notificationRef = doc(collection(db, 'notifications'));
        batch.set(notificationRef, {
            userId: contract.clientId,
            title: notificationTitle,
            description: notificationDescription,
            read: false,
            createdAt: serverTimestamp()
        });

        await batch.commit();

        fetchContracts(auth.currentUser!);
        toast({ title: "Estado del proyecto actualizado", description: "El cliente ha sido notificado." });

    } catch(error) {
        console.error("Error updating project status:", error);
        toast({ title: "Error", description: "No se pudo actualizar el estado del proyecto.", variant: "destructive" });
    }
  }

  const handleNotifyDelay = async (contract: Contract) => {
     const notificationRef = doc(collection(db, 'notifications'));
     await setDoc(notificationRef, {
        userId: contract.clientId,
        title: 'Posible retraso en el proyecto',
        description: `El freelancer de "${contract.projectTitle}" ha notificado que el proyecto podría tomar más tiempo de lo esperado. Por favor, contacta para más detalles.`,
        read: false,
        createdAt: serverTimestamp()
     });
     toast({ title: "Cliente notificado", description: "Se ha enviado una notificación de retraso al cliente." });
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
          <h1 className="text-3xl font-bold">Mis Proyectos</h1>
          <p className="text-muted-foreground">Aquí puedes ver y gestionar tus proyectos activos y pasados.</p>
      </div>
      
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
                        <h4 className="font-semibold text-muted-foreground">Cliente</h4>
                        <p className="text-lg">{contract.clientName}</p>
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
                 {contract.status === 'active' && (
                    <div className="flex flex-wrap gap-2 justify-end pt-4">
                        <Button 
                            variant="outline" 
                            size="lg"
                            onClick={() => handleNotifyDelay(contract)}
                        >
                            <AlertTriangle className="mr-2 h-4 w-4"/>
                            Notificar Retraso
                        </Button>
                         <Button 
                            variant="destructive" 
                            size="lg"
                            onClick={() => handleUpdateStatus(contract, 'cancelled', 'Proyecto cancelado', `El freelancer ha cancelado el proyecto "${contract.projectTitle}".`)}
                         >
                            <XCircle className="mr-2 h-4 w-4"/>
                            Cancelar Proyecto
                        </Button>
                        <Button 
                            size="lg"
                            onClick={() => handleUpdateStatus(contract, 'pending-client-approval', 'Proyecto completado', `El freelancer ha marcado el proyecto "${contract.projectTitle}" como completado.`)}
                        >
                            <CheckCircle className="mr-2 h-4 w-4"/>
                            Marcar como Completado
                        </Button>
                    </div>
                 )}
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <h2 className="mt-4 text-xl font-semibold">No tienes ningún proyecto activo</h2>
              <p className="mt-2 text-muted-foreground">Cuando un cliente acepte tu propuesta, tu proyecto aparecerá aquí.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
