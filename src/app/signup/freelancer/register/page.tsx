
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup, type User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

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

export default function FreelancerRegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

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
  
  const handleSuccessfulRegistration = async (user: User, data: Partial<FormData>) => {
    // Check if user document already exists
    const userDocRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
        await updateProfile(user, {
            displayName: data.fullName,
        });

        await setDoc(doc(db, 'users', user.uid), {
            uid: user.uid,
            fullName: data.fullName,
            email: user.email,
            country: data.country,
            role: 'freelancer',
        });

         toast({
            title: "¡Registro exitoso!",
            description: "Tu cuenta de freelancer ha sido creada. Ahora completa tu perfil.",
        });
        router.push('/signup/freelancer/profile');

    } else {
        const userData = userDoc.data();
         if (userData.role === 'freelancer') {
            toast({ title: "Inicio de sesión exitoso" });
            router.push('/dashboard/freelancer');
        } else {
            toast({ title: "Error", description: "Ya existe una cuenta de cliente con este email.", variant: "destructive" });
        }
    }
  };


  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      await handleSuccessfulRegistration(userCredential.user, data);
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

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
         // This is a new user, create their document.
         await setDoc(userDocRef, {
            uid: user.uid,
            email: user.email,
            fullName: user.displayName,
            role: 'freelancer', // Explicitly set role
            country: '' // Will be filled in later steps
        });
        toast({
            title: "¡Registro exitoso!",
            description: "Tu cuenta ha sido creada. Ahora completa tu perfil.",
        });
        router.push('/signup/freelancer/profile');
      } else {
        // User already exists
        const userData = userDoc.data();
        if (userData && userData.role === 'freelancer') {
            // User is already a freelancer, log them in.
            toast({ title: "¡Inicio de sesión exitoso!" });
            router.push('/dashboard/freelancer');
        } else if (userData && userData.role === 'client') {
            // User is a client, show error.
            toast({ title: "Error", description: "Ya existe una cuenta de cliente con este email.", variant: "destructive" });
        } else {
            // User exists but has no role, update them.
            await setDoc(userDocRef, { role: 'freelancer' }, { merge: true });
            toast({ title: "Cuenta actualizada a Freelancer", description: "Por favor completa tu perfil." });
            router.push('/signup/freelancer/profile');
        }
      }

    } catch (error) {
      console.error("Error during Google Sign-In", error);
      toast({
        title: "Error de inicio de sesión con Google",
        description: "Hubo un problema al intentar iniciar sesión con Google.",
        variant: "destructive",
      });
    }
  };


  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      <div className="p-8 md:p-12 flex items-center justify-center">
        <div className="max-w-md w-full">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground mb-8 text-center">
                Crea una cuenta
            </h1>
            
            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    O regístrate con tu email
                    </span>
                </div>
            </div>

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
                      <Input type="email" placeholder="Email" {...field} />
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
                      <FormLabel className="text-sm">
                        Al crear tu cuenta, estás aceptando los <Link href="#" className="text-primary hover:underline">términos de servicio</Link> y la <Link href="#" className="text-primary hover:underline">política de privacidad</Link>.
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
             <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                Crea tu cuenta
            </Button>
            </form>
          </Form>
           <div className="mt-8 text-center text-sm text-muted-foreground">
            ¿Ya estas registrado?{' '}
            <Link href="/login" className="font-bold text-primary hover:underline">
                Ingresa
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <Image src="https://placehold.co/800x1200.png" alt="Freelancer working" width={800} height={1200} className="h-full w-full object-cover" data-ai-hint="smiling woman computer" />
         <div className="absolute top-1/4 left-3/4 -translate-x-1/2 -translate-y-1/2 text-white p-8">
            <h2 className="text-5xl font-bold">EasyWork.</h2>
            <p className="text-3xl mt-4">Tu trabajo.</p>
            <p className="text-3xl">Tu lugar.</p>
            <p className="text-3xl">Tu eliges.</p>
        </div>
      </div>
    </div>
  );
}
