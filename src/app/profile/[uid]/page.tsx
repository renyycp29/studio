
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowLeft, Linkedin, Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface UserProfile {
  fullName: string;
  email: string;
  role?: string;
  tagline?: string;
  skills?: string[];
  experience?: string;
  photoURL?: string;
  nativeLanguage?: string;
  otherLanguages?: string[];
  country?: string;
  experienceInIT?: string;
  gender?: string;
  linkedin?: string;
  github?: string;
  personalPage?: string;
  whatsapp?: string;
}

export default function PublicFreelancerProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const uid = params.uid as string;

  useEffect(() => {
    if (uid) {
        const fetchProfile = async () => {
            try {
                const docRef = doc(db, 'users', uid);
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
        };
        fetchProfile();
    }
  }, [uid]);

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <p>No se pudo cargar el perfil del freelancer.</p>
        <Button asChild variant="link" className="mt-4">
            <Link href="/dashboard/client/find-freelancers">
                <ArrowLeft className="mr-2 h-4 w-4"/>
                Volver a la búsqueda
            </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-muted/40">
        <div className="container mx-auto py-12">
            <div className="mb-8">
                <Button asChild variant="outline">
                    <Link href="/dashboard/client/find-freelancers">
                        <ArrowLeft className="mr-2 h-4 w-4"/>
                        Volver a la búsqueda
                    </Link>
                </Button>
            </div>
            <div className="space-y-8">
            
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                        <AvatarImage src={profile.photoURL} alt={profile.fullName} />
                        <AvatarFallback className="text-3xl">{getInitials(profile.fullName)}</AvatarFallback>
                        </Avatar>
                        <div className="text-center sm:text-left flex-1">
                            <h1 className="text-3xl font-bold">{profile.fullName}</h1>
                            <p className="text-muted-foreground text-lg">{profile.tagline || profile.role}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 self-start">
                            <Button>Contratar</Button>
                            <Button variant="outline">Enviar Mensaje</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Acerca de su profesión</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Experiencia en IT</span>
                        <span className="font-semibold">{profile.experienceInIT || 'No especificado'}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Rol Principal</span>
                        <span className="font-semibold">{profile.role || 'No especificado'}</span>
                    </div>
                </CardContent>
            </Card>
            
            {profile.skills && profile.skills.length > 0 && (
              <Card>
                  <CardHeader>
                  <CardTitle>Habilidades</CardTitle>
                  </CardHeader>
                  <CardContent>
                  <div className="flex flex-wrap gap-2">
                      {profile.skills?.map(skill => (
                          <Badge key={skill} variant="secondary">{skill}</Badge>
                      ))}
                      </div>
                  </CardContent>
              </Card>
            )}

            {profile.otherLanguages && profile.otherLanguages.length > 0 && (
              <Card>
                  <CardHeader>
                  <CardTitle>Idiomas</CardTitle>
                  </CardHeader>
                  <CardContent>
                  <div className="flex flex-wrap items-center gap-4">
                      {profile.otherLanguages?.map(lang => (
                          <Badge key={lang} variant="outline">{lang}</Badge>
                      ))}
                      </div>
                  </CardContent>
              </Card>
            )}

            {profile.experience && (
              <Card>
                  <CardHeader>
                  <CardTitle>Experiencia laboral</CardTitle>
                  </CardHeader>
                  <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{profile.experience}</p>
                  </CardContent>
              </Card>
            )}
            
            <Card>
                <CardHeader>
                <CardTitle>Acerca del freelancer</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <h4 className="font-semibold text-sm">Nombre completo</h4>
                        <p className="text-muted-foreground">{profile.fullName}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-sm">País de residencia</h4>
                        <p className="text-muted-foreground">{profile.country}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-sm">Género</h4>
                        <p className="text-muted-foreground">{profile.gender || 'No especificado'}</p>
                    </div>
                </CardContent>
            </Card>

            {(profile.linkedin || profile.github || profile.personalPage) && (
              <Card>
                  <CardHeader>
                      <CardTitle>Redes sociales</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      {profile.linkedin && (
                          <div className="flex justify-between items-center">
                              <h4 className="font-semibold text-sm flex items-center gap-2"><Linkedin className="h-4 w-4"/> Linkedin</h4>
                              <Button asChild variant="link">
                                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Ver perfil <ExternalLink className="ml-2 h-4 w-4"/></a>
                              </Button>
                          </div>
                      )}
                      {profile.github && (
                          <div className="flex justify-between items-center">
                              <h4 className="font-semibold text-sm flex items-center gap-2"><Github className="h-4 w-4"/> Github</h4>
                              <Button asChild variant="link">
                                <a href={profile.github} target="_blank" rel="noopener noreferrer">Ver perfil <ExternalLink className="ml-2 h-4 w-4"/></a>
                              </Button>
                          </div>
                      )}
                      {profile.personalPage && (
                          <div className="flex justify-between items-center">
                              <h4 className="font-semibold text-sm flex items-center gap-2"><ExternalLink className="h-4 w-4"/> Página personal</h4>
                              <Button asChild variant="link">
                                <a href={profile.personalPage} target="_blank" rel="noopener noreferrer">Visitar <ExternalLink className="ml-2 h-4 w-4"/></a>
                              </Button>
                          </div>
                      )}
                  </CardContent>
              </Card>
            )}

            </div>
        </div>
    </div>
  );
}

    