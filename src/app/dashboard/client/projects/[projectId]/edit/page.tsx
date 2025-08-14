
'use client';

import Link from 'next/link';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { ArrowLeft, CalendarIcon, Loader2, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useState, useEffect, Suspense } from 'react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, updateDoc, Timestamp } from 'firebase/firestore';


const formSchema = z.object({
  title: z.string().min(10, 'El título debe tener al menos 10 caracteres.'),
  description: z.string().min(30, 'La descripción debe tener al menos 30 caracteres.'),
  skills: z.array(z.string()).min(1, 'Debes agregar al menos una habilidad.'),
  budget_type: z.enum(['fixed', 'hourly']),
  budget_amount: z.coerce.number().min(1, 'El presupuesto debe ser mayor a 0.'),
  delivery_date: z.date().optional(),
});

type FormData = z.infer<typeof formSchema>;

function EditProjectForm() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const projectId = params.projectId as string;
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      skills: [],
      budget_type: 'fixed',
      budget_amount: 0,
    },
  });

  useEffect(() => {
    if (!projectId) return;
    const fetchProjectData = async () => {
        try {
            const projectRef = doc(db, 'projects', projectId);
            const projectSnap = await getDoc(projectRef);
            if (projectSnap.exists()) {
                const projectData = projectSnap.data();
                form.reset({
                    ...projectData,
                    delivery_date: projectData.delivery_date ? (projectData.delivery_date as Timestamp).toDate() : undefined,
                });
            } else {
                 toast({ title: "Error", description: "Proyecto no encontrado.", variant: "destructive" });
                 router.push('/dashboard/client/projects');
            }
        } catch(error) {
            console.error("Error fetching project data", error);
            toast({ title: "Error", description: "No se pudo cargar la información del proyecto.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    }
    fetchProjectData();
  }, [projectId, form, router, toast]);

  const [skillInput, setSkillInput] = useState('');

  const handleAddSkill = () => {
    const newSkill = skillInput.trim();
    if (newSkill && !form.getValues('skills').includes(newSkill)) {
      form.setValue('skills', [...form.getValues('skills'), newSkill]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    form.setValue(
      'skills',
      form.getValues('skills').filter((skill) => skill !== skillToRemove)
    );
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const user = auth.currentUser;

    if (!user) {
        toast({
            title: "Error",
            description: "Debes iniciar sesión para editar un proyecto.",
            variant: "destructive",
        });
        setIsSubmitting(false);
        router.push('/login');
        return;
    }

    try {
        const projectRef = doc(db, 'projects', projectId);
        await updateDoc(projectRef, {
            ...data,
        });
        
        toast({
            title: "¡Proyecto actualizado!",
            description: "Tu proyecto ha sido actualizado exitosamente.",
        });
        router.push('/dashboard/client/projects');
    } catch (error) {
        console.error("Error updating project: ", error);
        toast({
            title: "Error al actualizar",
            description: "Hubo un problema al guardar tu proyecto. Por favor, inténtalo de nuevo.",
            variant: "destructive",
        });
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

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="mb-8">
        <Link
          href="/dashboard/client/projects"
          className="inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a mis proyectos
        </Link>
      </div>

       <div className="text-center mb-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Editar Proyecto
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Realiza los cambios necesarios en tu proyecto.
        </p>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl font-bold">Título del proyecto</FormLabel>
                <FormControl>
                  <Input placeholder="Ej: Desarrollo de una tienda online con Shopify" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl font-bold">Descripción del proyecto</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe en detalle lo que necesitas, los objetivos, el alcance, etc."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="skills"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl font-bold">Habilidades requeridas</FormLabel>
                <div className="flex gap-2">
                  <Input
                    placeholder="Ej: React, Node.js, Diseño Gráfico"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                     onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={handleAddSkill}>
                    <Plus className="mr-2" /> Agregar
                  </Button>
                </div>
                 <FormDescription>
                  Presiona Enter o haz clic en Agregar para añadir una habilidad.
                </FormDescription>
                <div className="mt-2 flex flex-wrap gap-2">
                  {form.getValues('skills').map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-base">
                      {skill}
                      <button
                        type="button"
                        className="ml-2 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        onClick={() => handleRemoveSkill(skill)}
                      >
                        <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="budget_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xl font-bold">Presupuesto</FormLabel>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecciona un tipo de presupuesto" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="fixed">Presupuesto fijo</SelectItem>
                          <SelectItem value="hourly">Presupuesto por hora</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <FormField
                        control={form.control}
                        name="budget_amount"
                        render={({ field: amountField }) => (
                          <FormItem>
                            <FormControl>
                              <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                <Input type="number" placeholder="Ej: 500" {...amountField} className="pl-7" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <FormDescription>
                    El presupuesto se maneja en dólares estadounidenses (USD).
                  </FormDescription>
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="delivery_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xl font-bold">Fecha de entrega</FormLabel>
                     <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP", { locale: es })
                            ) : (
                              <span>Selecciona una fecha</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                             {field.value && (
                              <X
                                className="ml-2 h-4 w-4 opacity-50 hover:opacity-100"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  field.onChange(undefined);
                                }}
                              />
                            )}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          locale={es}
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date(new Date().setHours(0,0,0,0))
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormDescription>
                      Opcional. Fecha máxima para la finalización del proyecto.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </div>
          
          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Guardando cambios...' : 'Guardar Cambios'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default function EditProjectPage() {
    return (
        <Suspense fallback={<div className="flex justify-center items-center h-screen"><Loader2 className="h-16 w-16 animate-spin text-primary" /></div>}>
            <EditProjectForm />
        </Suspense>
    )
}
