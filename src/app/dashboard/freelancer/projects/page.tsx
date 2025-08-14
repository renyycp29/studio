
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp, doc, updateDoc, writeBatch, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Loader2, CheckCircle, XCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface Contract {
  id: string;
  projectTitle: string;
  clientName: string;
  agreedAmount: number;
  status: 'active' | 'completed' | 'cancelled' | 'pending-client-approval' | 'in-dispute';
  clientId: string;
  projectId: string;
  createdAt: Timestamp;
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    active: "default",
    completed: "secondary",
    cancelled: "destructive",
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
            const data = doc.data();
            userContracts.push({ 
                id: doc.id,
                ...data,
                clientName: data.clientName || 'Cliente Anónimo' // Fallback
            } as Contract);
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

        const notificationRef = doc(collection(db, 'notifications'));
        batch.set(notificationRef, {
            userId: contract.clientId,
            title: notificationTitle,
            description: notificationDescription,
            read: false,
            createdAt: serverTimestamp()
        });

        await batch.commit();

        setContracts(contracts.map(c => c.id === contract.id ? { ...c, status: newStatus } : c));
        toast({ title: "Estado del proyecto actualizado", description: "El cliente ha sido notificado." });

    } catch(error) {
        console.error("Error updating project status:", error);
        toast({ title: "Error", description: "No se pudo actualizar el estado del proyecto.", variant: "destructive" });
    }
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
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold">Mis Proyectos</h1>
            <p className="text-muted-foreground">Aquí puedes ver y gestionar tus proyectos activos y pasados.</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Todos los proyectos</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Título</TableHead>
                        <TableHead>Cliente</TableHead>
                        <TableHead>Monto</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead><span className="sr-only">Acciones</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {contracts.length > 0 ? (
                        contracts.map((contract: Contract) => (
                            <TableRow key={contract.id}>
                                <TableCell className="font-medium">{contract.projectTitle}</TableCell>
                                <TableCell>{contract.clientName}</TableCell>
                                <TableCell>${contract.agreedAmount.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[contract.status]} className="capitalize">{statusText[contract.status]}</Badge>
                                </TableCell>
                                <TableCell>
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>Ver Detalles</DropdownMenuItem>
                                            {contract.status === 'active' && (
                                                <>
                                                <DropdownMenuItem onClick={() => handleUpdateStatus(contract, 'pending-client-approval', 'Proyecto completado', `El freelancer ha marcado el proyecto "${contract.projectTitle}" como completado.`)}>
                                                    <CheckCircle className="mr-2 h-4 w-4"/>
                                                    Marcar como completado
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive" onClick={() => handleUpdateStatus(contract, 'cancelled', 'Proyecto cancelado', `El freelancer ha cancelado el proyecto "${contract.projectTitle}".`)}>
                                                    <XCircle className="mr-2 h-4 w-4"/>
                                                    Cancelar proyecto
                                                </DropdownMenuItem>
                                                </>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                No tienes ningún proyecto activo.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  );
}
