
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { ArrowLeft, Loader2, User, Info, Plus, X } from 'lucide-react';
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
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { updateProfile } from 'firebase/auth';


const formSchema = z.object({
  whatsapp: z.string().min(5, 'El número de WhatsApp no es válido.'),
  countryCode: z.string().min(1, 'Debes seleccionar un código de país.'),
  nativeLanguage: z.string().min(2, 'Por favor, ingresa tu idioma nativo.'),
  otherLanguages: z.array(z.string()).optional(),
  photoURL: z.string().url('URL de foto no válida').optional(),
});

type FormData = z.infer<typeof formSchema>;

const countryCodes = [
  { code: '+57', country: 'Colombia', flag: '🇨🇴' },
  { code: '+54', country: 'Argentina', flag: '🇦🇷' },
  { code: '+52', country: 'México', flag: '🇲🇽' },
  { code: '+56', country: 'Chile', flag: '🇨🇱' },
  { code: '+51', country: 'Perú', flag: '🇵🇪' },
  { code: '+34', country: 'España', flag: '🇪🇸' },
];

export default function FreelancerPersonalInfoPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userDisplayName, setUserDisplayName] = useState('');
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [languageInput, setLanguageInput] = useState('');

  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserDisplayName(user.displayName || '');
      setPreviewImage(user.photoURL);
    } else {
        router.push('/login');
    }
  }, [router]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      whatsapp: '',
      countryCode: '+57',
      nativeLanguage: '',
      otherLanguages: [],
      photoURL: '',
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        form.setValue('photoURL', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleAddLanguage = () => {
    const newLanguage = languageInput.trim();
    if (newLanguage && !form.getValues('otherLanguages')?.includes(newLanguage)) {
      form.setValue('otherLanguages', [...(form.getValues('otherLanguages') || []), newLanguage]);
      setLanguageInput('');
    }
  };

  const handleRemoveLanguage = (langToRemove: string) => {
    form.setValue(
      'otherLanguages',
      form.getValues('otherLanguages')?.filter((lang) => lang !== langToRemove)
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
      
      const photoURL = data.photoURL || user.photoURL || '';

      const profileData = {
        whatsapp: `${data.countryCode}${data.whatsapp}`,
        nativeLanguage: data.nativeLanguage,
        otherLanguages: data.otherLanguages || [],
        photoURL: photoURL,
      };

      await setDoc(doc(db, 'users', user.uid), profileData, { merge: true });
      
      if(photoURL && user.photoURL !== photoURL) {
        await updateProfile(user, { photoURL });
      }

      toast({
        title: "¡Perfil completado!",
        description: "Tu perfil está listo. ¡Bienvenido a EasyWork!",
        variant: 'success',
      });
      
      router.push('/dashboard/freelancer');
      // Force a reload to ensure auth state and layout are up-to-date
      setTimeout(() => window.location.reload(), 300);

    } catch (error) {
      console.error("Error updating profile: ", error);
      toast({
        title: "Error al actualizar",
        description: "Hubo un problema al guardar tus datos. Por favor, inténtalo de nuevo.",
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
          href="/signup/freelancer/profile"
          className="inline-flex items-center text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Link>
      </div>

      <div className="text-center mb-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Ya casi, define los últimos detalles...
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Es momento de saber un poco más sobre ti.
        </p>
      </div>
      
      <Progress value={90} className="w-full max-w-lg mx-auto mb-12" />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-lg mx-auto">
            <div className="flex flex-col items-center gap-4">
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    accept="image/*"
                    className="hidden"
                />
                <div
                    className="relative w-32 h-32 rounded-full bg-muted flex items-center justify-center cursor-pointer overflow-hidden"
                    onClick={() => fileInputRef.current?.click()}
                >
                {previewImage ? (
                    <Image src={previewImage} alt="Profile" layout="fill" objectFit="cover" />
                ) : (
                    <User className="w-16 h-16 text-muted-foreground" />
                )}
                </div>
                <div className="text-center">
                    <p className="font-bold text-lg">{userDisplayName}</p>
                    <Button type="button" variant="link" onClick={() => fileInputRef.current?.click()}>
                        Arrastra o selecciona una imagen de perfil
                    </Button>
                </div>
            </div>


          <FormField
            control={form.control}
            name="whatsapp"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold">¿Cuál es tu número de WhatsApp?</FormLabel>
                <div className="flex gap-2">
                    <FormField
                        control={form.control}
                        name="countryCode"
                        render={({ field: countryCodeField }) => (
                            <Select onValueChange={countryCodeField.onChange} defaultValue={countryCodeField.value}>
                                <FormControl>
                                    <SelectTrigger className="w-[120px]">
                                        <SelectValue placeholder="Código" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                {countryCodes.map((c) => (
                                    <SelectItem key={c.code} value={c.code}>
                                    {c.flag} {c.code}
                                    </SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                        )}
                    />
                  <FormControl>
                    <Input type="tel" placeholder="Tu número" {...field} />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
           <Card className="bg-primary/5 border-primary/20 p-4">
                <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                    <h4 className="font-bold text-sm">¿Por qué solicitamos tu número telefónico?</h4>
                    <p className="text-sm text-foreground/80">
                        Lo usaremos para validar tu identidad si es necesario. No te enviaremos spam.
                    </p>
                </div>
                </div>
            </Card>


          <FormField
            control={form.control}
            name="nativeLanguage"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold">¿Cuál es tu lengua materna?</FormLabel>
                <FormControl>
                  <Input placeholder="Ej: Español" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="otherLanguages"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold">¿Qué otros idiomas hablas?</FormLabel>
                <div className="flex gap-2">
                  <Input
                    placeholder="Ej: Inglés, Portugués"
                    value={languageInput}
                    onChange={(e) => setLanguageInput(e.target.value)}
                     onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddLanguage();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={handleAddLanguage}>
                    <Plus className="mr-2 h-4 w-4" /> Agregar
                  </Button>
                </div>
                 <FormDescription>
                  Presiona Enter o haz clic en Agregar para añadir una habilidad.
                </FormDescription>
                <div className="mt-2 flex flex-wrap gap-2">
                  {field.value?.map((lang) => (
                    <Badge key={lang} variant="secondary" className="text-base">
                      {lang}
                      <button
                        type="button"
                        className="ml-2 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        onClick={() => handleRemoveLanguage(lang)}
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

          <div className="mt-12 flex justify-between">
            <Button variant="outline" type="button" onClick={() => router.back()}>
              Atrás
            </Button>
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'Guardando...' : 'Guardar y Finalizar'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

    