
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp, doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Loader2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

interface Proposal {
    id: string;
    projectTitle: string;
    status: 'enviada' | 'revisada' | 'aceptada' | 'declinada' | 'retirada';
    createdAt: Timestamp;
    projectId: string;
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" } = {
    enviada: "outline",
    revisada: "default",
    aceptada: "success",
    declinada: "destructive",
    retirada: "warning"
}

export default function FreelancerProposalsPage() {
    const [proposals, setProposals] = useState<Proposal[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const { toast } = useToast();

    const fetchProposals = async (user: User) => {
        try {
            const q = query(collection(db, 'proposals'), where('freelancerId', '==', user.uid));
            const querySnapshot = await getDocs(q);
            const userProposals: Proposal[] = [];
            querySnapshot.forEach((doc) => {
                userProposals.push({ id: doc.id, ...doc.data() } as Proposal);
            });
            // Sort proposals by creation date, newest first
            userProposals.sort((a, b) => b.createdAt.toDate().getTime() - a.createdAt.toDate().getTime());
            setProposals(userProposals);
        } catch (error) {
            console.error("Error fetching proposals:", error);
            toast({ title: "Error", description: "No se pudieron cargar las propuestas.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
            if (user) {
                fetchProposals(user);
            } else {
                router.push('/login');
            }
        });

        return () => unsubscribe();
    }, [router, toast]);
    
    const handleWithdrawProposal = async (proposalId: string) => {
        try {
            const proposalRef = doc(db, 'proposals', proposalId);
            await updateDoc(proposalRef, {
                status: 'retirada'
            });

            setProposals(proposals.map(p => p.id === proposalId ? { ...p, status: 'retirada' } : p));

            toast({
                title: "Propuesta Retirada",
                description: "Has retirado tu propuesta exitosamente."
            });
        } catch (error) {
            console.error("Error withdrawing proposal: ", error);
            toast({ title: "Error", description: "No se pudo retirar la propuesta.", variant: "destructive" });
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
      <div>
        <h1 className="text-3xl font-bold">Mis Propuestas</h1>
        <p className="text-muted-foreground">Aquí puedes ver y gestionar las propuestas que has enviado.</p>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Historial de propuestas</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Proyecto</TableHead>
                        <TableHead>Fecha de envío</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead><span className="sr-only">Acciones</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {proposals.length > 0 ? (
                        proposals.map(proposal => (
                            <TableRow key={proposal.id}>
                                <TableCell className="font-medium">{proposal.projectTitle}</TableCell>
                                <TableCell>{formatDistanceToNow(proposal.createdAt.toDate(), { addSuffix: true, locale: es })}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[proposal.status] || 'default'} className="capitalize">
                                        {proposal.status}
                                    </Badge>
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
                                            <DropdownMenuItem asChild>
                                                <Link href={`/dashboard/freelancer/proposals/${proposal.id}`}>Ver Propuesta</Link>
                                            </DropdownMenuItem>
                                            {(proposal.status === 'enviada' || proposal.status === 'revisada') && (
                                                <DropdownMenuItem onClick={() => handleWithdrawProposal(proposal.id)}>
                                                    Retirar Propuesta
                                                </DropdownMenuItem>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">
                                No has enviado ninguna propuesta todavía.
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
