
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { ArrowLeft, Loader2, Plus, X } from 'lucide-react';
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
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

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

const formSchema = z.object({
  tagline: z.string().min(2, 'El titular debe tener al menos 2 caracteres.'),
  category: z.string().min(1, 'Debes seleccionar una categoría.'),
  skills: z.array(z.string()).min(1, 'Debes agregar al menos una habilidad.'),
  experience: z.string().min(30, 'La descripción de tu experiencia debe tener al menos 30 caracteres.'),
});

type FormData = z.infer<typeof formSchema>;

export default function FreelancerProfilePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tagline: '',
      category: initialCategory || '',
      skills: [],
      experience: '',
    },
  });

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
        description: "Debes iniciar sesión para completar tu perfil.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      router.push('/login');
      return;
    }

    try {
      await setDoc(doc(db, 'users', user.uid), data, { merge: true });
      toast({
        title: "¡Perfil guardado!",
        description: "Ahora, completa tus datos personales.",
      });
      router.push('/signup/freelancer/personal-info');
    } catch (error) {
      console.error("Error updating profile: ", error);
      toast({
        title: "Error al actualizar",
        description: "Hubo un problema al guardar tu perfil. Por favor, inténtalo de nuevo.",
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
          href="/signup/freelancer/register"
          className="inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Link>
      </div>

       <div className="text-center mb-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Área y Habilidades
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Define tu profesión, habilidades y experiencia para que los clientes puedan encontrarte.
        </p>
      </div>
      
      <Progress value={66} className="w-full max-w-lg mx-auto mb-12" />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="tagline"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl font-bold">Titular Profesional</FormLabel>
                <FormDescription>¿Cuál es tu título o especialidad principal?</FormDescription>
                <FormControl>
                  <Input placeholder="Ej: Full Stack Developer, Diseñador Gráfico" {...field} />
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
                <FormLabel className="text-xl font-bold">Categoría Principal</FormLabel>
                <FormDescription>Esta es la categoría que seleccionaste. Puedes cambiarla si es necesario.</FormDescription>
                 <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona tu categoría principal" />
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
            name="skills"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl font-bold">Habilidades</FormLabel>
                <FormDescription>¿Cuáles son tus habilidades principales?</FormDescription>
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
                    <Plus className="mr-2 h-4 w-4" /> Agregar
                  </Button>
                </div>
                 <FormDescription>
                  Presiona Enter o haz clic en Agregar para añadir una habilidad.
                </FormDescription>
                <div className="mt-2 flex flex-wrap gap-2">
                  {field.value.map((skill) => (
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

          <FormField
            control={form.control}
            name="experience"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xl font-bold">Experiencia</FormLabel>
                <FormDescription>Describe tu experiencia, años en el sector, y tipos de proyectos en los que has trabajado.</FormDescription>
                <FormControl>
                  <Textarea
                    placeholder="Ej: Tengo 5 años de experiencia en desarrollo web, especializándome en la creación de aplicaciones e-commerce con React y Node.js..."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="mt-12 flex justify-between">
            <Button variant="outline" type="button" onClick={() => router.back()}>
              Atrás
            </Button>
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Guardando...' : 'Continuar'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

    