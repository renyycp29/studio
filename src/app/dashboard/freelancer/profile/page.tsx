
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Plus, Edit } from 'lucide-react';

interface UserProfile {
  fullName: string;
  email: string;
  role?: string;
  skills?: string[];
  experience?: string;
  photoURL?: string;
  nativeLanguage?: string;
  otherLanguages?: string[];
  country?: string;
  whatsapp?: string;
}

export default function FreelancerProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
            console.log("No such document!");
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
  }, [router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center">
        No se pudo cargar el perfil. Por favor, intenta de nuevo.
      </div>
    );
  }
  
  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }


  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      <Card>
        <CardContent className="p-6">
             <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                <AvatarImage src={profile.photoURL} alt={profile.fullName} />
                <AvatarFallback className="text-3xl">{getInitials(profile.fullName)}</AvatarFallback>
                </Avatar>
                <div>
                <h1 className="text-3xl font-bold">{profile.fullName}</h1>
                <p className="text-muted-foreground text-lg">{profile.role}</p>
                </div>
            </div>
        </CardContent>
      </Card>

      {/* About your profession */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Acerca de tu profesión</CardTitle>
          <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Experiencia en IT</span>
                <span className="font-semibold">1 año</span>
            </div>
            <div className="space-y-2">
                <h4 className="font-semibold text-sm mb-2">Roles</h4>
                <div className="flex flex-wrap gap-2">
                    {profile.role && <Badge variant="outline">{profile.role}</Badge>}
                </div>
            </div>
             <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Expectativa salarial</h4>
                 <Button variant="link" className="p-0 h-auto">
                    <Plus className="h-4 w-4 mr-1"/>
                    Agregar
                </Button>
            </div>
        </CardContent>
      </Card>
      
      {/* Skills */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Habilidades</CardTitle>
           <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
        </CardHeader>
        <CardContent>
           <div className="flex flex-wrap gap-2">
            {profile.skills?.map(skill => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
            </div>
        </CardContent>
      </Card>

      {/* Languages */}
       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Idiomas</CardTitle>
           <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
        </CardHeader>
        <CardContent>
           <div className="space-y-4">
               {profile.nativeLanguage && <p><span className="font-semibold">Nativo:</span> {profile.nativeLanguage}</p>}
                <div className="flex flex-wrap items-center gap-4">
                    {profile.otherLanguages?.map(lang => (
                        <Badge key={lang} variant="outline">{lang}</Badge>
                    ))}
                    <Button variant="link" className="p-0 h-auto">
                        <Plus className="h-4 w-4 mr-1"/>
                        Agregar
                    </Button>
                </div>
            </div>
        </CardContent>
      </Card>

      {/* Work Experience */}
       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Experiencia laboral</CardTitle>
           <Button variant="link" className="p-0 h-auto">
                <Plus className="h-4 w-4 mr-1"/>
                Agregar
            </Button>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{profile.experience || 'No has agregado tu experiencia laboral.'}</p>
        </CardContent>
      </Card>
      
      {/* About you */}
       <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Acerca de ti</CardTitle>
           <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Nombre completo</h4>
                <p className="text-muted-foreground">{profile.fullName}</p>
            </div>
             <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">País de residencia</h4>
                <p className="text-muted-foreground">{profile.country}</p>
            </div>
             <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Género</h4>
                 <Button variant="link" className="p-0 h-auto">
                    <Plus className="h-4 w-4 mr-1"/>
                    Agregar
                </Button>
            </div>
        </CardContent>
      </Card>

    {/* Social Networks */}
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Redes sociales</CardTitle>
            <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
        </CardHeader>
        <CardContent className="space-y-4">
             <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Linkedin</h4>
                 <Button variant="link" className="p-0 h-auto">
                    <Plus className="h-4 w-4 mr-1"/>
                    Agregar
                </Button>
            </div>
             <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Github</h4>
                 <Button variant="link" className="p-0 h-auto">
                    <Plus className="h-4 w-4 mr-1"/>
                    Agregar
                </Button>
            </div>
             <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Página personal</h4>
                 <Button variant="link" className="p-0 h-auto">
                    <Plus className="h-4 w-4 mr-1"/>
                    Agregar
                </Button>
            </div>
        </CardContent>
    </Card>

    {/* Account */}
    <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Cuenta</CardTitle>
            <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Email</h4>
                <p className="text-muted-foreground">{profile.email}</p>
            </div>
            <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm">Whatsapp</h4>
                <p className="text-muted-foreground">{profile.whatsapp || 'No agregado'}</p>
            </div>
        </CardContent>
    </Card>

    </div>
  );
}
