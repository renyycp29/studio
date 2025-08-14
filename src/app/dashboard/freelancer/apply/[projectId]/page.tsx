
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc, Timestamp, addDoc, collection, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { Loader2, ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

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

const proposalSchema = z.object({
  coverLetter: z.string().min(50, 'Tu carta de presentación debe tener al menos 50 caracteres.'),
  proposedAmount: z.coerce.number().min(1, 'El monto propuesto debe ser mayor a 0.'),
  estimatedTimeline: z.coerce.number().min(1, 'La estimación de tiempo debe ser mayor a 0.'),
  timelineUnit: z.enum(['days', 'weeks', 'months']),
});

type ProposalFormData = z.infer<typeof proposalSchema>;

export default function ApplyToProjectPage() {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const projectId = params.projectId as string;

  const form = useForm<ProposalFormData>({
    resolver: zodResolver(proposalSchema),
    defaultValues: {
      coverLetter: '',
      proposedAmount: 0,
      estimatedTimeline: 1,
      timelineUnit: 'days',
    },
  });

  useEffect(() => {
    if (projectId) {
      const fetchProject = async () => {
        try {
          const docRef = doc(db, 'projects', projectId);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const projectData = { id: docSnap.id, ...docSnap.data() } as Project;
            setProject(projectData);
            form.setValue('proposedAmount', projectData.budget_amount || 0);
          } else {
            toast({ title: "Error", description: "Proyecto no encontrado.", variant: "destructive" });
            router.push('/dashboard/freelancer');
          }
        } catch (error) {
          console.error("Error fetching project:", error);
          toast({ title: "Error", description: "No se pudo cargar el proyecto.", variant: "destructive" });
        } finally {
          setLoading(false);
        }
      };
      fetchProject();
    }
  }, [projectId, router, toast, form]);

  const onSubmit = async (data: ProposalFormData) => {
    setIsSubmitting(true);
    const user = auth.currentUser;
    if (!user || !project) {
        toast({ title: "Error", description: "Debes iniciar sesión para aplicar.", variant: "destructive" });
        setIsSubmitting(false);
        return;
    }

    const batch = writeBatch(db);
    
    try {
        // 1. Create the proposal
        const proposalRef = doc(collection(db, 'proposals'));
        batch.set(proposalRef, {
            projectId: project.id,
            projectTitle: project.title,
            clientId: project.clientId,
            freelancerId: user.uid,
            freelancerName: user.displayName || 'Freelancer Anónimo',
            ...data,
            status: 'enviada',
            createdAt: serverTimestamp(),
        });

        // 2. Create a notification for the client
        const clientNotificationRef = doc(collection(db, 'notifications'));
        batch.set(clientNotificationRef, {
            userId: project.clientId,
            title: 'Nueva propuesta recibida',
            description: `El freelancer ${user.displayName || 'Anónimo'} ha enviado una propuesta para tu proyecto "${project.title}".`,
            read: false,
            createdAt: serverTimestamp()
        });
        
        // 3. Create a notification for the freelancer
        const freelancerNotificationRef = doc(collection(db, 'notifications'));
        batch.set(freelancerNotificationRef, {
            userId: user.uid,
            title: '¡Propuesta Enviada!',
            description: `Tu propuesta para el proyecto "${project.title}" ha sido enviada. El cliente será notificado.`,
            read: false,
            createdAt: serverTimestamp()
        });

        // 4. Commit the batch
        await batch.commit();

        toast({ title: "¡Propuesta Enviada!", description: "Tu propuesta ha sido enviada al cliente." });
        router.push('/dashboard/freelancer/proposals');

    } catch(error) {
        console.error("Error sending proposal:", error);
        toast({ title: "Error", description: "No se pudo enviar tu propuesta.", variant: "destructive" });
    } finally {
        setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!project) {
    return null;
  }

  const amountLabel = project.budget_type === 'hourly' 
    ? "Tarifa Propuesta (USD por hora)" 
    : "Monto Propuesto (Fijo)";

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="mb-8">
        <Link href="/dashboard/freelancer" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a las oportunidades
        </Link>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>{project.title}</CardTitle>
          <CardDescription>Estás aplicando a este proyecto. Asegúrate de leer la descripción cuidadosamente.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{project.description}</p>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-bold mb-6">Tu Propuesta</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="coverLetter"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Carta de Presentación</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe por qué eres el freelancer ideal para este proyecto. Menciona tu experiencia relevante." className="min-h-[150px]" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="proposedAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{amountLabel}</FormLabel>
                   <FormControl>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                        <Input type="number" placeholder={project.budget_amount.toString()} {...field} className="pl-7" min="1" />
                      </div>
                    </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="estimatedTimeline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tiempo Estimado</FormLabel>
                  <div className="flex gap-2">
                    <FormControl>
                      <Input type="number" placeholder="Ej: 30" {...field} min="1" />
                    </FormControl>
                    <FormField
                      control={form.control}
                      name="timelineUnit"
                      render={({ field: unitField }) => (
                        <Select onValueChange={unitField.onChange} defaultValue={unitField.value}>
                           <FormControl>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                           </FormControl>
                           <SelectContent>
                            <SelectItem value="days">Días</SelectItem>
                            <SelectItem value="weeks">Semanas</SelectItem>
                            <SelectItem value="months">Meses</SelectItem>
                           </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              Enviar Propuesta
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
