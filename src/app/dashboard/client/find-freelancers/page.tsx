
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, Search } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface FreelancerProfile {
  uid: string;
  fullName: string;
  email: string;
  role?: string;
  skills?: string[];
  experience?: string;
  photoURL?: string;
  country?: string;
}

export default function FindFreelancersPage() {
  const [freelancers, setFreelancers] = useState<FreelancerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const q = query(collection(db, 'users'), where('role', '==', 'freelancer'));
          const querySnapshot = await getDocs(q);
          const freelancerList: FreelancerProfile[] = [];
          querySnapshot.forEach((doc) => {
            freelancerList.push({ uid: doc.id, ...doc.data() } as FreelancerProfile);
          });
          setFreelancers(freelancerList);
        } catch (error) {
          console.error("Error fetching freelancers:", error);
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
    <>
      <div className="pb-4 border-b mb-8">
        <h1 className="text-2xl font-bold">Encuentra al freelancer ideal</h1>
        <p className="text-muted-foreground">Explora perfiles, habilidades y experiencia para tu próximo proyecto.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label className="font-semibold">Buscar</Label>
                <div className="relative">
                  <Input placeholder="Buscar por nombre o habilidad" />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-semibold">Actividad Profesional</Label>
                 <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Todas las profesiones" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="tech">Programación y Tecnología</SelectItem>
                        <SelectItem value="design">Diseño y Multimedia</SelectItem>
                    </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-semibold">Habilidades</Label>
                <Input placeholder="Ingresa las habilidades que necesitas" />
              </div>

              <div className="space-y-2">
                <Label className="font-semibold">Ubicación del freelancer</Label>
                 <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Todos los países" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="co">Colombia</SelectItem>
                        <SelectItem value="ar">Argentina</SelectItem>
                    </SelectContent>
                </Select>
              </div>

              <Button className="w-full">Aplicar filtros</Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-3 space-y-6">
          {freelancers.length > 0 ? (
            freelancers.map((freelancer) => (
              <Card key={freelancer.uid}>
                <CardContent className="p-6 flex flex-col sm:flex-row gap-6">
                  <Avatar className="h-24 w-24 border-2 border-primary/20">
                    <AvatarImage src={freelancer.photoURL} alt={freelancer.fullName} />
                    <AvatarFallback className="text-3xl">{getInitials(freelancer.fullName)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="font-bold text-xl">{freelancer.fullName}</h2>
                            <p className="text-primary font-medium">{freelancer.role}</p>
                            <p className="text-sm text-muted-foreground mt-1">{freelancer.country}</p>
                        </div>
                        <Button>Contratar</Button>
                    </div>
                    
                    <p className="text-muted-foreground mt-4 text-sm">{freelancer.experience}</p>

                     <div className="mt-4 flex flex-wrap gap-2">
                        {freelancer.skills?.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <h2 className="mt-4 text-xl font-semibold">No se encontraron freelancers</h2>
                <p className="mt-2 text-muted-foreground">Intenta ajustar tus filtros o revisa más tarde.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
