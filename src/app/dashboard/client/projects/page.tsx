
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MoreVertical, Briefcase, Loader2, FileText } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  budget_type: string;
  budget_amount: number;
  createdAt: Timestamp;
}

export default function ClientProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const q = query(collection(db, 'projects'), where('clientId', '==', user.uid));
          const querySnapshot = await getDocs(q);
          const userProjects: Project[] = [];
          querySnapshot.forEach((doc) => {
            userProjects.push({ id: doc.id, ...doc.data() } as Project);
          });
          setProjects(userProjects);
        } catch (error) {
          console.error("Error fetching projects:", error);
        } finally {
          setLoading(false);
        }
      } else {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [router]);
  
  const budgetTypeMap = {
    fixed: "Precio fijo",
    hourly: "Por hora"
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
        <h1 className="text-3xl font-bold mb-8">Mis proyectos</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Card>
                <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Estado</label>
                        {/* A Select component could go here */}
                         <div className="w-full h-10 border rounded-md bg-gray-100"></div>
                    </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium">Mensajes</label>
                        <div className="flex gap-2">
                            <Button variant="outline" className="flex-1">Todos</Button>
                            <Button variant="ghost" className="flex-1">Sin leer</Button>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Button variant="ghost" className="w-full justify-start text-left">En conversación</Button>
                     </div>
                     <div className="space-y-2">
                        <Button variant="ghost" className="w-full justify-start text-left">Contiene entregables</Button>
                     </div>
                </CardContent>
            </Card>
          </div>
          <div className="md:col-span-3 space-y-6">
            {projects.length > 0 ? (
              projects.map((project) => (
                <Card key={project.id}>
                  <CardContent className="p-6 flex justify-between items-start">
                    <div>
                      <h2 className="font-bold text-lg">{project.title}</h2>
                      <p className="text-sm text-muted-foreground mt-1">
                        0 mensajes (0 nuevos) - Tipo: {budgetTypeMap[project.budget_type as keyof typeof budgetTypeMap]}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Publicado: {formatDistanceToNow(project.createdAt.toDate(), { addSuffix: true, locale: es })}
                      </p>
                      <Button asChild variant="link" className="px-0 h-auto mt-4">
                          <Link href={`/dashboard/client/projects/${project.id}/proposals`}>
                            <FileText className="mr-2 h-4 w-4" />
                            Ver Propuestas
                          </Link>
                      </Button>
                    </div>
                    <div className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-5 w-5" />
                        </Button>
                        <Link href="#" className="text-sm text-primary hover:underline mt-4 block">
                            Ver todos los freelancers interesados
                        </Link>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Briefcase className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h2 className="mt-4 text-xl font-semibold">No tienes proyectos publicados</h2>
                  <p className="mt-2 text-muted-foreground">¡Publica tu primer proyecto para empezar a recibir propuestas!</p>
                  <Button className="mt-6" onClick={() => router.push('/signup/client/post-project')}>
                    Publicar un proyecto
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
    </>
  );
}
