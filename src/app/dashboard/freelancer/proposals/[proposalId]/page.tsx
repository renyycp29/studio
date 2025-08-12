
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Loader2, ArrowLeft, FileText, User, DollarSign, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

interface Project {
  id: string;
  title: string;
  description: string;
  budget_type: 'fixed' | 'hourly';
  budget_amount: number;
  skills: string[];
  createdAt: Timestamp;
  clientId: string;
}

interface Proposal {
    id: string;
    freelancerId: string;
    freelancerName: string;
    coverLetter: string;
    proposedAmount: number;
    estimatedTimeline: number;
    timelineUnit: 'days' | 'weeks' | 'months';
    status: 'enviada' | 'revisada' | 'aceptada' | 'declinada' | 'retirada';
    projectId: string;
}

const timelineUnitMap = {
    days: "Días",
    weeks: "Semanas",
    months: "Meses",
}

export default function ViewProposalPage() {
    const [proposal, setProposal] = useState<Proposal | null>(null);
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const proposalId = params.proposalId as string;

    useEffect(() => {
        if (proposalId) {
            const fetchDetails = async () => {
                try {
                    const proposalRef = doc(db, 'proposals', proposalId);
                    const proposalSnap = await getDoc(proposalRef);

                    if (!proposalSnap.exists()) {
                        toast({ title: "Error", description: "Propuesta no encontrada.", variant: "destructive" });
                        router.push('/dashboard/freelancer/proposals');
                        return;
                    }
                    
                    const proposalData = { id: proposalSnap.id, ...proposalSnap.data() } as Proposal;
                    setProposal(proposalData);

                    const projectRef = doc(db, 'projects', proposalData.projectId);
                    const projectSnap = await getDoc(projectRef);

                    if (projectSnap.exists()) {
                        setProject({ id: projectSnap.id, ...projectSnap.data() } as Project);
                    } else {
                         toast({ title: "Error", description: "No se pudo cargar la información del proyecto.", variant: "destructive" });
                    }

                } catch (error) {
                    console.error("Error fetching details:", error);
                    toast({ title: "Error", description: "No se pudieron cargar los detalles.", variant: "destructive" });
                } finally {
                    setLoading(false);
                }
            };
            fetchDetails();
        }
    }, [proposalId, router, toast]);
    

    if (loading) {
        return (
          <div className="flex justify-center items-center h-screen">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
        );
    }

     if (!proposal || !project) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-muted">
                <p className="text-lg text-muted-foreground mb-4">No se pudo cargar la información.</p>
                <Button onClick={() => router.back()}>Volver</Button>
            </div>
        );
    }
    
    return (
        <div className="container mx-auto py-12 max-w-4xl">
            <div className="mb-8">
                <Link href="/dashboard/freelancer/proposals" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a mis propuestas
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Project Details */}
                <Card>
                    <CardHeader>
                        <CardTitle>Detalles del Proyecto</CardTitle>
                        <CardDescription>{project.title}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground">{project.description}</p>
                        <Separator />
                         <div>
                            <h4 className="font-semibold text-sm">Presupuesto del cliente</h4>
                            <p className="font-bold text-lg text-primary">${project.budget_amount.toLocaleString()}</p>
                        </div>
                    </CardContent>
                </Card>

                 {/* Proposal Details */}
                <Card className="border-primary bg-primary/5">
                    <CardHeader>
                        <CardTitle className="text-primary">Tu Propuesta</CardTitle>
                        <CardDescription>Esta fue la información que enviaste al cliente.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-sm flex items-center gap-2"><FileText className="h-4 w-4"/>Carta de Presentación</h4>
                            <p className="text-sm text-muted-foreground mt-2 pl-6 border-l-2 ml-2 border-primary/50">{proposal.coverLetter}</p>
                        </div>
                        <Separator />
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-semibold text-sm flex items-center gap-2"><DollarSign className="h-4 w-4"/>Monto Propuesto</h4>
                                <p className="font-bold text-lg">${proposal.proposedAmount.toLocaleString()}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm flex items-center gap-2"><Clock className="h-4 w-4"/>Tiempo Estimado</h4>
                                <p className="font-bold text-lg">{proposal.estimatedTimeline} {timelineUnitMap[proposal.timelineUnit]}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
