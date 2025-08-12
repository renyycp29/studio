
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Loader2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface Proposal {
    id: string;
    projectTitle: string;
    status: 'enviada' | 'revisada' | 'aceptada' | 'declinada';
    createdAt: Timestamp;
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    enviada: "outline",
    revisada: "default",
    aceptada: "secondary",
    declinada: "destructive"
}

export default function FreelancerProposalsPage() {
    const [proposals, setProposals] = useState<Proposal[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
            if (user) {
                try {
                    const q = query(collection(db, 'proposals'), where('freelancerId', '==', user.uid));
                    const querySnapshot = await getDocs(q);
                    const userProposals: Proposal[] = [];
                    querySnapshot.forEach((doc) => {
                        userProposals.push({ id: doc.id, ...doc.data() } as Proposal);
                    });
                    setProposals(userProposals);
                } catch (error) {
                    console.error("Error fetching proposals:", error);
                } finally {
                    setLoading(false);
                }
            } else {
                router.push('/login');
            }
        });

        return () => unsubscribe();
    }, [router]);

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
                                    <Badge variant={statusVariant[proposal.status] || 'default'}>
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
                                            <DropdownMenuItem>Ver Propuesta</DropdownMenuItem>
                                            {proposal.status === 'enviada' && <DropdownMenuItem>Retirar Propuesta</DropdownMenuItem>}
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
