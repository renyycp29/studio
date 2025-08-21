
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Loader2, Linkedin, Github, ExternalLink, Mail, Phone, MapPin, Download, ArrowLeft, Briefcase, User as UserIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';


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

export default function ResumePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
            console.log('No such document!');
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

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map((n) => n[0]).join('').toUpperCase();
  };

  const handleDownloadPdf = async () => {
    if (!profile) return;
    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.getElementById('resume-content');
    const opt = {
      margin:       0.5,
      filename:     `Hoja_de_vida_${profile.fullName}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-muted">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-muted">
        <p className="text-lg text-muted-foreground mb-4">No se pudo cargar el perfil.</p>
        <Button onClick={() => router.back()}>Volver</Button>
      </div>
    );
  }

  return (
    <div className="bg-muted min-h-screen">
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-10 no-print">
        <div className="container mx-auto max-w-4xl p-4 flex justify-between items-center">
             <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al Panel
            </Button>
            <Button onClick={handleDownloadPdf}>
                <Download className="mr-2 h-4 w-4" />
                Descargar PDF
            </Button>
        </div>
      </header>

      <div className="p-4 sm:p-8 md:p-12 print:p-0">
        <div id="resume-content" className="max-w-4xl mx-auto bg-white shadow-2xl print:shadow-none rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3">

            {/* Left Column */}
            <div className="col-span-1 bg-gray-100 p-8 print:bg-gray-100">
                <div className="flex flex-col items-center text-center">
                    <Avatar className="h-32 w-32 border-4 border-white shadow-md">
                        <AvatarImage src={profile.photoURL} alt={profile.fullName} />
                        <AvatarFallback className="text-5xl">{getInitials(profile.fullName)}</AvatarFallback>
                    </Avatar>
                </div>

                <Separator className="my-8 bg-gray-300"/>

                <div className="space-y-6">
                <h3 className="text-xl font-bold uppercase tracking-wider text-gray-700">Contacto</h3>
                <div className="space-y-4 text-sm text-gray-600">
                    {profile.email && (
                        <div className="flex items-center gap-3">
                            <Mail className="h-4 w-4 text-primary"/>
                            <a href={`mailto:${profile.email}`} className="break-all">{profile.email}</a>
                        </div>
                    )}
                    {profile.whatsapp && (
                        <div className="flex items-center gap-3">
                            <Phone className="h-4 w-4 text-primary"/>
                            <span>{profile.whatsapp}</span>
                        </div>
                    )}
                     {profile.country && (
                        <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-primary"/>
                            <span>{profile.country}</span>
                        </div>
                    )}
                     {profile.gender && (
                        <div className="flex items-center gap-3">
                            <UserIcon className="h-4 w-4 text-primary"/>
                            <span>{profile.gender}</span>
                        </div>
                    )}
                </div>
                </div>

                {(profile.linkedin || profile.github || profile.personalPage) && (
                    <>
                    <Separator className="my-8 bg-gray-300"/>
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold uppercase tracking-wider text-gray-700">Redes</h3>
                        <div className="space-y-4 text-sm text-gray-600">
                            {profile.linkedin && (
                                <div>
                                    <div className="flex items-center gap-3">
                                        <Linkedin className="h-4 w-4 text-primary"/>
                                        <span className="font-semibold">LinkedIn</span>
                                    </div>
                                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline break-all text-xs pl-7">{profile.linkedin}</a>
                                </div>
                            )}
                             {profile.github && (
                                <div>
                                    <div className="flex items-center gap-3">
                                        <Github className="h-4 w-4 text-primary"/>
                                        <span className="font-semibold">GitHub</span>
                                    </div>
                                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:underline break-all text-xs pl-7">{profile.github}</a>
                                </div>
                            )}
                             {profile.personalPage && (
                                <div>
                                    <div className="flex items-center gap-3">
                                        <ExternalLink className="h-4 w-4 text-primary"/>
                                        <span className="font-semibold">Página Web</span>
                                    </div>
                                    <a href={profile.personalPage} target="_blank" rel="noopener noreferrer" className="hover:underline break-all text-xs pl-7">{profile.personalPage}</a>
                                </div>
                            )}
                        </div>
                    </div>
                    </>
                )}

            </div>

            {/* Right Column */}
            <div className="col-span-2 p-8">
                 <div className="text-left mb-12">
                    <h1 className="text-5xl font-extrabold text-gray-800">{profile.fullName}</h1>
                    <p className="text-2xl text-primary font-medium mt-2">{profile.tagline || profile.role}</p>
                </div>
                
                {profile.experience && (
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4 uppercase tracking-wider">Perfil</h2>
                        <p className="text-gray-700 whitespace-pre-wrap">{profile.experience}</p>
                    </div>
                )}
                
                {(profile.experienceInIT || profile.role) && (
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4 uppercase tracking-wider">Experiencia Profesional</h2>
                        <div className="space-y-2">
                            {profile.experienceInIT && (
                                <div className="flex justify-between">
                                    <span className="font-semibold">Experiencia en IT:</span>
                                    <span>{profile.experienceInIT}</span>
                                </div>
                            )}
                             {profile.role && (
                                <div className="flex justify-between">
                                    <span className="font-semibold">Rol Principal:</span>
                                    <span>{profile.role}</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}
                
                {profile.skills && profile.skills.length > 0 && (
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4 uppercase tracking-wider">Habilidades</h2>
                        <div className="flex flex-wrap gap-2">
                        {profile.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-base">{skill}</Badge>
                        ))}
                        </div>
                    </div>
                )}

                 {((profile.nativeLanguage && profile.nativeLanguage.length > 0) || (profile.otherLanguages && profile.otherLanguages.length > 0)) && (
                    <div>
                        <h2 className="text-2xl font-bold border-b-2 border-primary pb-2 mb-4 uppercase tracking-wider">Idiomas</h2>
                         <div className="flex flex-wrap gap-2">
                            {profile.nativeLanguage && <Badge variant="outline">{profile.nativeLanguage} (Nativo)</Badge>}
                             {profile.otherLanguages?.map(lang => (
                                <Badge key={lang} variant="outline">{lang}</Badge>
                            ))}
                        </div>
                    </div>
                 )}
            </div>
            </div>
        </div>
        </div>
    </div>
  );
}
