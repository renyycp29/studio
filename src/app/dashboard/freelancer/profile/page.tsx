
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, updateProfile, type User as FirebaseUser } from 'firebase/auth';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, X, Edit, Save, Eye } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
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

const profileSchema = z.object({
  fullName: z.string().min(1, 'El nombre es requerido.'),
  email: z.string().email(),
  category: z.string().optional(),
  tagline: z.string().optional(),
  experienceInIT: z.string().optional(),
  skills: z.array(z.string()).optional(),
  experience: z.string().optional(),
  photoURL: z.string().optional(),
  nativeLanguage: z.string().optional(),
  otherLanguages: z.array(z.string()).optional(),
  country: z.string().optional(),
  nit: z.string().optional(),
  gender: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  personalPage: z.string().optional(),
  whatsapp: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function FreelancerProfilePage() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const { toast } = useToast();
  
  const [skillInput, setSkillInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      email: '',
      category: '',
      tagline: '',
      experienceInIT: '',
      skills: [],
      experience: '',
      photoURL: '',
      nativeLanguage: '',
      otherLanguages: [],
      country: '',
      nit: '',
      gender: '',
      linkedin: '',
      github: '',
      personalPage: '',
      whatsapp: '',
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
            form.reset(docSnap.data());
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        } finally {
          setLoading(false);
        }
      } else {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [router, form]);

  const handleAddSkill = () => {
    const newSkill = skillInput.trim();
    if (newSkill && !form.getValues('skills')?.includes(newSkill)) {
      form.setValue('skills', [...(form.getValues('skills') || []), newSkill]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    form.setValue(
      'skills',
      form.getValues('skills')?.filter((skill) => skill !== skillToRemove)
    );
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

  const onSubmit = async (data: ProfileFormData) => {
    setIsSubmitting(true);
    if (!user) return;

    // Sanitize data to remove undefined values
    const sanitizedData = Object.entries(data).reduce((acc, [key, value]) => {
        if (value !== undefined) {
            (acc as any)[key] = value;
        } else if (key === 'skills' || key === 'otherLanguages') {
            (acc as any)[key] = [];
        } else {
            (acc as any)[key] = '';
        }
        return acc;
    }, {} as ProfileFormData);


    try {
        await setDoc(doc(db, 'users', user.uid), sanitizedData, { merge: true });
        
        if (user.displayName !== sanitizedData.fullName) {
          await updateProfile(user, { displayName: sanitizedData.fullName });
        }

        toast({
            title: "¡Perfil Actualizado!",
            description: "Tu información ha sido guardada correctamente."
        });
        window.location.reload();
    } catch(error) {
        console.error("Error updating profile", error);
        toast({
            title: "Error",
            description: "No se pudo actualizar tu perfil.",
            variant: "destructive"
        })
    } finally {
        setIsSubmitting(false);
    }

  };
  
  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardContent className="p-6">
              <div className="flex items-center gap-6">
                  <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                    <AvatarImage src={form.watch('photoURL')} alt={form.watch('fullName')} />
                    <AvatarFallback className="text-3xl">{getInitials(form.watch('fullName'))}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input placeholder="Tu nombre completo" {...field} className="text-3xl font-bold border-0 shadow-none p-0 focus-visible:ring-0" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="tagline"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input placeholder="Tu titular profesional, ej: Full Stack Developer" {...field} value={field.value ?? ''} className="text-lg text-muted-foreground border-0 shadow-none p-0 focus-visible:ring-0" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
              </div>
          </CardContent>
        </Card>

        {/* About your profession */}
        <Card>
          <CardHeader>
            <CardTitle>Acerca de tu profesión</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Categoría Principal</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value ?? ''}>
                      <FormControl>
                        <SelectTrigger className="max-w-xs">
                          <SelectValue placeholder="Selecciona tu categoría" />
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
                name="experienceInIT"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Experiencia en IT</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: 5 años" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </CardContent>
        </Card>
        
        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Habilidades</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="skills"
              render={({ field }) => (
                <FormItem>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Añadir habilidad"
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
                  <div className="mt-4 flex flex-wrap gap-2">
                    {field.value?.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                        <button
                          type="button"
                          className="ml-2"
                          onClick={() => handleRemoveSkill(skill)}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Languages */}
        <Card>
          <CardHeader>
            <CardTitle>Idiomas</CardTitle>
          </CardHeader>
          <CardContent>
             <FormField
                control={form.control}
                name="otherLanguages"
                render={({ field }) => (
                <FormItem>
                    <div className="flex gap-2">
                    <Input
                        placeholder="Añadir idioma"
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
                    <div className="mt-4 flex flex-wrap gap-2">
                    {field.value?.map((lang) => (
                        <Badge key={lang} variant="outline">
                        {lang}
                        <button
                            type="button"
                            className="ml-2"
                            onClick={() => handleRemoveLanguage(lang)}
                        >
                            <X className="h-3 w-3" />
                        </button>
                        </Badge>
                    ))}
                    </div>
                    <FormMessage />
                </FormItem>
                )}
            />
          </CardContent>
        </Card>

        {/* Work Experience */}
        <Card>
          <CardHeader>
            <CardTitle>Experiencia laboral</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea placeholder="Describe tu experiencia laboral aquí..." {...field} value={field.value ?? ''} className="min-h-[150px]" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        {/* About you */}
        <Card>
          <CardHeader>
            <CardTitle>Acerca de ti</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Nombre completo</FormLabel>
                    <Input className="max-w-xs" {...field} readOnly />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nit"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>NIT / Documento</FormLabel>
                    <FormControl>
                        <Input placeholder="Tu NIT o documento" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>País de residencia</FormLabel>
                    <FormControl>
                        <Input placeholder="Ej: Colombia" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Género</FormLabel>
                    <FormControl>
                        <Input placeholder="Ej: Femenino" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </CardContent>
        </Card>

      {/* Social Networks */}
      <Card>
          <CardHeader>
              <CardTitle>Redes sociales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="linkedin"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Linkedin</FormLabel>
                    <FormControl>
                        <Input placeholder="URL de tu perfil de Linkedin" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="github"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Github</FormLabel>
                    <FormControl>
                        <Input placeholder="URL de tu perfil de Github" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="personalPage"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Página personal</FormLabel>
                    <FormControl>
                        <Input placeholder="URL de tu página personal o portafolio" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </CardContent>
      </Card>

      {/* Account */}
      <Card>
          <CardHeader>
              <CardTitle>Cuenta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
              <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-sm">Email</h4>
                  <p className="text-muted-foreground">{form.watch('email')}</p>
              </div>
              <FormField
                control={form.control}
                name="whatsapp"
                render={({ field }) => (
                  <FormItem className="flex justify-between items-center">
                    <FormLabel>Whatsapp</FormLabel>
                    <FormControl>
                        <Input placeholder="Tu número con código de país" {...field} value={field.value ?? ''} className="max-w-xs"/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </CardContent>
      </Card>
      
      <div className="flex justify-end sticky bottom-6 gap-4">
        <Button 
            type="button" 
            size="lg" 
            variant="outline"
            onClick={() => router.push('/dashboard/freelancer/resume')}
        >
            <Eye className="mr-2 h-4 w-4" /> 
            Ver Hoja de Vida
        </Button>
        <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Save className="mr-2 h-4 w-4" /> }
            Guardar Cambios
        </Button>
      </div>
    </form>
    </Form>
  );
}
