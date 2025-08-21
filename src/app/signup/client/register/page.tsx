'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { useState, Suspense } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';
import Image from 'next/image';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

const formSchema = z.object({
  fullName: z.string().min(1, 'Este valor es requerido.'),
  email: z.string().email('Email inválido.'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres.'),
  country: z.string().min(1, 'Debes seleccionar un país.'),
  terms: z.boolean().refine((val) => val === true, {
    message: 'Debes aceptar los términos y condiciones.',
  }),
});

type FormData = z.infer<typeof formSchema>;

const countries = ["Colombia", "Argentina", "México", "Chile", "Perú", "España", "Otro"];

function RegisterForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const category = searchParams.get('category');


  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      country: '',
      terms: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: data.fullName,
      });

      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        fullName: data.fullName,
        email: data.email,
        country: data.country,
        role: 'client',
      });

      toast({
        title: "¡Registro exitoso!",
        description: "Tu cuenta ha sido creada.",
      });
      router.push(`/signup/client/post-project?category=${category || ''}`);
    } catch (error: any) {
      console.error(error);
      const errorCode = error.code;
      let errorMessage = "Ocurrió un error al registrar la cuenta.";
      if (errorCode === 'auth/email-already-in-use') {
        errorMessage = "Este correo electrónico ya está en uso.";
      } else if (errorCode === 'auth/configuration-not-found') {
        errorMessage = "Error de configuración de Firebase. Por favor, inténtelo de nuevo más tarde."
      }
      toast({
        title: "Error de registro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground mb-8">
            Crea tu perfil
            </h1>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="Nombre completo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input type="email" placeholder="Email laboral" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="relative">
                      <FormControl>
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Contraseña"
                          {...field}
                        />
                      </FormControl>
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="País" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {countries.map((country) => (
                            <SelectItem key={country} value={country}>
                            {country}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="terms"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Acepto los <Link href="#" className="text-primary hover:underline">términos y condiciones</Link> y la <Link href="#" className="text-primary hover:underline">política de privacidad</Link>.
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
              <div className="flex items-center justify-between pt-4">
                <p className="text-sm text-muted-foreground">
                    ¿Ya estas registrado?{' '}
                    <Link href="/login" className="font-bold text-primary hover:underline">
                        Ingresa
                    </Link>
                </p>
                 <Button type="submit" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : null}
                    Comienza
                </Button>
              </div>
            </form>
          </Form>
        </div>
        <div className="md:col-span-1">
          <Card className="bg-primary/5 border-primary/20 p-6 sticky top-24">
              <h4 className="font-bold text-lg mb-4">Crea tu perfil de manera gratuita para comenzar a trabajar con los mejores freelancers.</h4>
              <p className="text-sm text-foreground/80 mb-6">
                En el siguiente paso podrás dar más detalles sobre tus necesidades y sobre la forma de trabajo. Miles de freelancers están disponibles para hacer realidad tus ideas.
              </p>
              <p className="text-sm font-bold mb-4">Todas estas empresas y muchas más, se potencian con nosotros</p>
              <div className="grid grid-cols-3 gap-4 items-center">
                <Image src="https://placehold.co/100x40.png" alt="Uber" width={100} height={40} data-ai-hint="logo uber" />
                <Image src="https://placehold.co/100x40.png" alt="Unilever" width={100} height={40} data-ai-hint="logo unilever" />
                <Image src="https://placehold.co/100x40.png" alt="Quilmes" width={100} height={40} data-ai-hint="logo quilmes" />
                <Image src="https://placehold.co/100x40.png" alt="OLX" width={100} height={40} data-ai-hint="logo olx" />
                <Image src="https://placehold.co/100x40.png" alt="Ambev" width={100} height={40} data-ai-hint="logo ambev" />
                <Image src="https://placehold.co/100x40.png" alt="Sirena" width={100} height={40} data-ai-hint="logo sirena" />
              </div>
          </Card>
        </div>
      </div>
  )
}


export default function ClientRegisterPage() {
  return (
    <div className="container mx-auto max-w-6xl py-12">
       <div className="mb-8">
        <Link href="/signup/client/category" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Link>
      </div>
      
      <Progress value={66} className="w-full max-w-lg mx-auto mb-12" />
      <Suspense fallback={<div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
        <RegisterForm />
      </Suspense>
      
    </div>
  );
}
