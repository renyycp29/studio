
'use client'

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { collection, query, where, getDocs, doc, updateDoc, getDoc, serverTimestamp, writeBatch, Timestamp } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { Loader2, ArrowLeft, Check, X as XIcon, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { User as FirebaseUser } from 'firebase/auth';

interface Proposal {
    id: string;
    freelancerId: string;
    freelancerName: string;
    coverLetter: string;
    proposedAmount: number;
    estimatedTimeline: number;
    timelineUnit: 'days' | 'weeks' | 'months';
    status: 'enviada' | 'revisada' | 'aceptada' | 'declinada' | 'retirada';
    projectTitle: string;
    clientId: string;
}

const timelineUnitMap = {
    days: "Días",
    weeks: "Semanas",
    months: "Meses",
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" } = {
    aceptada: "success",
    declinada: "destructive",
    retirada: "warning",
    enviada: "outline",
    revisada: "default"
};


export default function ViewProposalsPage() {
    const [proposals, setProposals] = useState<Proposal[]>([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const projectId = params.projectId as string;

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (projectId) {
            const fetchProposals = async () => {
                try {
                    const q = query(collection(db, 'proposals'), where('projectId', '==', projectId));
                    const querySnapshot = await getDocs(q);
                    const proposalList: Proposal[] = [];
                    querySnapshot.forEach((doc) => {
                        proposalList.push({ id: doc.id, ...doc.data() } as Proposal);
                    });
                    setProposals(proposalList);
                } catch (error) {
                    console.error("Error fetching proposals:", error);
                    toast({ title: "Error", description: "No se pudieron cargar las propuestas.", variant: "destructive" });
                } finally {
                    setLoading(false);
                }
            };
            fetchProposals();
        }
    }, [projectId, toast]);
    
    const handleAcceptProposal = async (proposal: Proposal) => {
        if (!user) {
            toast({ title: "Error", description: "Debes iniciar sesión para aceptar una propuesta.", variant: "destructive" });
            return;
        }
        const batch = writeBatch(db);

        try {
            const projectRef = doc(db, 'projects', projectId);
            const projectSnap = await getDoc(projectRef);
            if (!projectSnap.exists()) {
                toast({ title: "Error", description: "El proyecto ya no existe.", variant: "destructive" });
                return;
            }
            const projectData = projectSnap.data();

            // 1. Create a contract
            const contractRef = doc(collection(db, 'contracts'));
            batch.set(contractRef, {
                projectId: projectId,
                projectTitle: proposal.projectTitle,
                clientId: proposal.clientId,
                clientName: user.displayName,
                freelancerId: proposal.freelancerId,
                freelancerName: proposal.freelancerName,
                agreedAmount: proposal.proposedAmount,
                status: 'active',
                createdAt: serverTimestamp(),
                deliveryDate: projectData.delivery_date || null,
            });

            // 2. Create an invoice
            const invoiceRef = doc(collection(db, 'invoices'));
            batch.set(invoiceRef, {
                clientId: proposal.clientId,
                clientName: user.displayName,
                freelancerId: proposal.freelancerId,
                freelancerName: proposal.freelancerName,
                projectId: projectId,
                projectTitle: proposal.projectTitle,
                amount: proposal.proposedAmount,
                status: 'pendiente',
                createdAt: serverTimestamp(),
                paidAt: null,
            });

            // 3. Update proposal status
            const proposalRef = doc(db, 'proposals', proposal.id);
            batch.update(proposalRef, { status: 'aceptada' });
            
            // 4. Update the project status to indicate it has an accepted proposal
            batch.update(projectRef, { status: 'in-progress' });

            // 5. Create notification for the freelancer
            const notificationRef = doc(collection(db, 'notifications'));
            batch.set(notificationRef, {
                userId: proposal.freelancerId,
                title: '¡Propuesta Aceptada!',
                description: `¡Felicidades! Tu propuesta para el proyecto "${proposal.projectTitle}" ha sido aceptada.`,
                read: false,
                createdAt: serverTimestamp()
            });

            // 6. Commit all writes together
            await batch.commit();
            
            // 7. Update UI
            setProposals(proposals.map(p => p.id === proposal.id ? { ...p, status: 'aceptada' } : p));
            
            toast({ title: "¡Propuesta Aceptada!", description: `Se ha creado un contrato y una factura para ${proposal.freelancerName}.` });

        } catch (error) {
             console.error("Error accepting proposal:", error);
             toast({ title: "Error", description: "No se pudo aceptar la propuesta.", variant: "destructive" });
        }
    };
    
    const handleDeclineProposal = async (proposal: Proposal) => {
        if (!user) {
            toast({ title: "Error", description: "Debes iniciar sesión para rechazar una propuesta.", variant: "destructive" });
            return;
        }

        const batch = writeBatch(db);
        try {
            // 1. Update proposal status
            const proposalRef = doc(db, 'proposals', proposal.id);
            batch.update(proposalRef, { status: 'declinada' });

            // 2. Create notification for the freelancer
            const notificationRef = doc(collection(db, 'notifications'));
            batch.set(notificationRef, {
                userId: proposal.freelancerId,
                title: 'Propuesta Rechazada',
                description: `Tu propuesta para el proyecto "${proposal.projectTitle}" no ha sido aceptada en esta ocasión.`,
                read: false,
                createdAt: serverTimestamp()
            });

            // 3. Commit batch
            await batch.commit();

            // 4. Update UI
            setProposals(proposals.map(p => p.id === proposal.id ? { ...p, status: 'declinada' } : p));
            toast({ title: "Propuesta Rechazada", description: `Has rechazado la propuesta de ${proposal.freelancerName}.` });

        } catch(error) {
            console.error("Error declining proposal:", error);
            toast({ title: "Error", description: "No se pudo rechazar la propuesta.", variant: "destructive" });
        }
    };



    if (loading) {
        return (
          <div className="flex justify-center items-center h-screen">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
        );
    }
    
    return (
        <div className="container mx-auto py-12 max-w-6xl">
            <div className="mb-8">
                <Link href="/dashboard/client/projects" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a mis proyectos
                </Link>
            </div>

            <h1 className="text-3xl font-bold mb-2">Propuestas Recibidas</h1>
            <p className="text-muted-foreground mb-8">Revisa las propuestas de los freelancers para tu proyecto.</p>

            {proposals.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {proposals.map(proposal => (
                        <Card key={proposal.id} className="flex flex-col">
                            <CardHeader>
                                <div className='flex items-center gap-4'>
                                    <Avatar>
                                        <AvatarImage />
                                        <AvatarFallback>{proposal.freelancerName.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-xl">{proposal.freelancerName}</CardTitle>
                                        <Button asChild variant="link" className="p-0 h-auto">
                                            <Link href={`/profile/${proposal.freelancerId}`}><User className="mr-1 h-3 w-3"/>Ver Perfil</Link>
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                                <div>
                                    <h4 className="font-semibold text-sm">Propuesta</h4>
                                    <p className="text-muted-foreground text-sm mt-1 line-clamp-4">{proposal.coverLetter}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                                     <div>
                                        <h4 className="font-semibold text-sm">Monto Propuesto</h4>
                                        <p className="text-primary font-bold text-lg">${proposal.proposedAmount.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-sm">Tiempo Estimado</h4>
                                        <p className="font-bold text-lg">{proposal.estimatedTimeline} {timelineUnitMap[proposal.timelineUnit]}</p>
                                    </div>
                                </div>
                            </CardContent>
                            <div className="p-6 pt-0 mt-auto">
                                {proposal.status === 'enviada' ? (
                                    <div className="flex gap-2">
                                        <Button className="w-full" onClick={() => handleAcceptProposal(proposal)}>
                                            <Check className="mr-2 h-4 w-4"/> Aceptar
                                        </Button>
                                        <Button className="w-full" variant="outline" onClick={() => handleDeclineProposal(proposal)}>
                                            <XIcon className="mr-2 h-4 w-4"/> Rechazar
                                        </Button>
                                    </div>
                                ) : (
                                    <Badge variant={statusVariant[proposal.status] || 'destructive'} className="w-full justify-center text-sm py-2 capitalize">
                                        {proposal.status}
                                    </Badge>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card>
                    <CardContent className="p-12 text-center">
                        <h2 className="mt-4 text-xl font-semibold">No hay propuestas todavía</h2>
                        <p className="mt-2 text-muted-foreground">Cuando un freelancer aplique a tu proyecto, su propuesta aparecerá aquí.</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
