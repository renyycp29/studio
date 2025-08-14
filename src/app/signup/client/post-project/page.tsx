
'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { Progress } from '@/components/ui/progress';
import { useState, Suspense, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { auth, db } from '@/lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Checkbox } from '@/components/ui/checkbox';


const formSchema = z.object({
  title: z.string().min(10, 'El título debe tener al menos 10 caracteres.'),
  category: z.string().min(1, 'Debes seleccionar una categoría.'),
  description: z.string().min(30, 'La descripción debe tener al menos 30 caracteres.'),
  skills: z.array(z.string()).min(1, 'Debes agregar al menos una habilidad.'),
  budget_type: z.enum(['fixed', 'hourly']),
  budget_amount: z.coerce.number().min(1, 'El presupuesto debe ser mayor a 0.'),
  no_delivery_date: z.boolean().default(true),
  delivery_date: z.date().optional(),
}).refine(data => {
    if (!data.no_delivery_date) {
        return !!data.delivery_date;
    }
    return true;
}, {
    message: "Debes seleccionar una fecha de entrega si la opción no está marcada.",
    path: ["delivery_date"],
});

type FormData = z.infer<typeof formSchema>;

const categories = [
  { id: 'tech', name: 'Programación y Tecnología' },
  { id: 'design', name: 'Diseño y Multimedia' },
  { id: 'writing', name: 'Redacción y Traducción' },
  { id: 'marketing', name: 'Marketing Digital y Ventas' },
  { id: 'admin', name: 'Soporte Administrativo' },
  { id: 'legal', name: 'Legal' },
  { id: 'finance', name: 'Finanzas y Negocios' },
  { id: 'engineering', name: 'Ingeniería y Arquitectura' },
];

function PostProjectForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      category: initialCategory || '',
      description: '',
      skills: [],
      budget_type: 'fixed',
      budget_amount: 0,
      no_delivery_date: true,
    },
  });

  const noDeliveryDate = form.watch('no_delivery_date');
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
            description: "Debes iniciar sesión para publicar un proyecto.",
            variant: "destructive",
        });
        setIsSubmitting(false);
        router.push('/login');
        return;
    }

    try {
        const dataToSave: any = { ...data };
        if (data.no_delivery_date) {
            dataToSave.delivery_date = null;
        }
        delete dataToSave.no_delivery_date;

        await addDoc(collection(db, "projects"), {
            ...dataToSave,
            clientId: user.uid,
            createdAt: serverTimestamp(),
            status: 'open',
        });
        
        toast({
            title: "¡Proyecto publicado!",
            description: "Tu proyecto ha sido publicado exitosamente.",
        });
        router.push('/dashboard/client/projects');
    } catch (error) {
        console.error("Error publishing project: ", error);
        toast({
            title: "Error al publicar",
            description: "Hubo un problema al guardar tu proyecto. Por favor, inténtalo de nuevo.",
            variant: "destructive",
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="mb-8">
        <Link
          href={`/signup/client/category`}
          className="inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Link>
      </div>

       <div className="text-center mb-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Cuéntanos sobre tu proyecto
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Completa los siguientes campos para que los freelancers puedan entender tus necesidades.
        </p>
      </div>
      
      <Progress value={100} className="w-full max-w-lg mx-auto mb-12" />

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
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl font-bold">Categoría del proyecto</FormLabel>
                 <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una categoría para tu proyecto" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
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
            
            <div className="space-y-4">
                <FormLabel className="text-xl font-bold">Fecha de entrega</FormLabel>
                <FormField
                    control={form.control}
                    name="no_delivery_date"
                    render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                        <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                        />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                        <FormLabel>
                            No tengo una fecha de entrega específica
                        </FormLabel>
                        </div>
                    </FormItem>
                    )}
                />
                {!noDeliveryDate && (
                    <FormField
                        control={form.control}
                        name="delivery_date"
                        render={({ field }) => (
                        <FormItem>
                            <Popover>
                            <PopoverTrigger asChild>
                                <FormControl>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {field.value ? (
                                    format(field.value, "PPP", { locale: es })
                                    ) : (
                                    <span>Selecciona una fecha</span>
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
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                )}
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Publicando...' : 'Publicar Proyecto'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default function ClientPostProjectPage() {
  return (
    <Suspense fallback={<div className="flex h-full items-center justify-center"><Loader2 className="h-16 w-16 animate-spin text-primary"/></div>}>
      <PostProjectForm />
    </Suspense>
  )
}
