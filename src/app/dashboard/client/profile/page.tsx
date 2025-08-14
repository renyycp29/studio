
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, updateProfile, type User as FirebaseUser, reauthenticateWithCredential, EmailAuthProvider, updatePassword } from 'firebase/auth';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const profileSchema = z.object({
  fullName: z.string().min(1, 'El nombre completo es requerido.'),
  email: z.string().email('Email inválido.'),
  country: z.string().min(1, 'Debes seleccionar un país.'),
  phoneNumber: z.string().optional(),
  nit: z.string().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional(),
}).refine(data => {
  if (data.newPassword || data.email) {
     return !!data.currentPassword;
  }
  return true;
}, {
  message: "Debes ingresar tu contraseña actual para cambiarla.",
  path: ["currentPassword"],
}).refine(data => {
  if (data.newPassword) {
    return data.newPassword === data.confirmPassword;
  }
  return true;
}, {
  message: "Las contraseñas no coinciden.",
  path: ["confirmPassword"],
});

type ProfileFormData = z.infer<typeof profileSchema>;

const countries = ["Colombia", "Argentina", "México", "Chile", "Perú", "España", "Otro"];

export default function ClientProfilePage() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<FirebaseUser | null>(null);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      email: '',
      country: '',
      phoneNumber: '',
      nit: '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const userData = docSnap.data();
            form.reset({
              fullName: userData.fullName || currentUser.displayName || '',
              email: userData.email || currentUser.email || '',
              country: userData.country || '',
              phoneNumber: userData.phoneNumber || '',
              nit: userData.nit || '',
            });
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          toast({ title: "Error", description: "No se pudo cargar tu perfil.", variant: "destructive" });
        } finally {
          setLoading(false);
        }
      } else {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [router, form, toast]);

  const onSubmit = async (data: ProfileFormData) => {
    setIsSubmitting(true);
    if (!user || !user.email) {
      toast({ title: "Error", description: "No estás autenticado.", variant: "destructive" });
      setIsSubmitting(false);
      return;
    }

    try {
      const passwordChanged = !!data.newPassword;
      const emailChanged = user.email !== data.email;
      
      if (passwordChanged || emailChanged) {
         if (!data.currentPassword) {
            toast({ title: "Error", description: "Se requiere tu contraseña actual para realizar cambios.", variant: "destructive" });
            form.setError("currentPassword", { message: "Se requiere tu contraseña actual para realizar cambios." });
            setIsSubmitting(false);
            return;
        }
        const credential = EmailAuthProvider.credential(user.email, data.currentPassword);
        await reauthenticateWithCredential(user, credential);
        
        if (passwordChanged) {
            await updatePassword(user, data.newPassword!);
            toast({ title: "Contraseña actualizada", description: "Tu contraseña ha sido cambiada exitosamente." });
        }
      }
      
      if (user.displayName !== data.fullName) {
        await updateProfile(user, { displayName: data.fullName });
      }
      
      const firestoreData = { 
        fullName: data.fullName, 
        email: data.email,
        country: data.country,
        phoneNumber: data.phoneNumber || '',
        nit: data.nit || '',
      };
      
      const docRef = doc(db, 'users', user.uid);
      await setDoc(docRef, firestoreData, { merge: true });

      toast({
        title: "¡Perfil actualizado!",
        description: "Tu información ha sido guardada correctamente.",
      });
      form.reset({ ...form.getValues(), currentPassword: '', newPassword: '', confirmPassword: ''});

    } catch (error: any) {
      console.error("Error updating profile:", error);
      let errorMessage = "No se pudo actualizar tu perfil.";
      if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = 'La contraseña actual es incorrecta.';
        form.setError("currentPassword", { message: errorMessage });
      } else if (error.code === 'auth/requires-recent-login') {
        errorMessage = 'Esta acción requiere un inicio de sesión reciente. Por favor, vuelve a ingresar tu contraseña.';
        form.setError("currentPassword", { message: errorMessage });
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'La nueva contraseña es demasiado débil.';
        form.setError("newPassword", { message: errorMessage });
      } else if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'El nuevo email ya está en uso por otra cuenta.';
        form.setError("email", { message: errorMessage });
      }
      toast({ title: "Error al actualizar", description: errorMessage, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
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
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Mi Perfil</CardTitle>
          <CardDescription>Edita tu información personal. Para cambiar tu email o contraseña, necesitarás tu contraseña actual.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre Completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu nombre completo" {...field} />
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
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu email" {...field} readOnly className="bg-muted/50 cursor-not-allowed" />
                    </FormControl>
                     <FormDescription>
                       El email funciona como tu identificador de inicio de sesión. Si necesitas cambiarlo, por favor, contacta con soporte.
                    </FormDescription>
                     <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>NIT / Documento de Identidad (Opcional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu NIT o documento" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Número de teléfono (Opcional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Tu número de teléfono" {...field} value={field.value ?? ''}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>País</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona tu país" />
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

              <div className="border-t pt-6 space-y-6">
                 <FormField
                    control={form.control}
                    name="currentPassword"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Contraseña Actual</FormLabel>
                        <FormControl>
                        <Input type="password" placeholder="Requerida para cambiar contraseña o email" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nueva Contraseña</FormLabel>
                        <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Confirmar Nueva Contraseña</FormLabel>
                        <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
             
              <div className="flex justify-end">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Guardar Cambios
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
