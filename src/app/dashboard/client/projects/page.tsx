
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp, doc, deleteDoc, writeBatch } from 'firebase/firestore';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MoreVertical, Briefcase, Loader2, FileText, Trash2, Edit } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

interface Project {
  id: string;
  title: string;
  budget_type: string;
  budget_amount: number;
  category: string;
  createdAt: Timestamp;
}

const categoryMap: { [key: string]: string } = {
  tech: 'Programación y Tecnología',
  design: 'Diseño y Multimedia',
  writing: 'Redacción y Traducción',
  marketing: 'Marketing Digital y Ventas',
  admin: 'Soporte Administrativo',
  legal: 'Legal',
  finance: 'Finanzas y Negocios',
  engineering: 'Ingeniería y Arquitectura',
};

export default function ClientProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        fetchProjects(currentUser);
      } else {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [router]);

  const fetchProjects = async (currentUser: User) => {
    try {
        const q = query(collection(db, 'projects'), where('clientId', '==', currentUser.uid));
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
  }

  const handleDeleteProject = async (projectId: string) => {
    try {
      // First, delete all proposals associated with the project
      const proposalsQuery = query(collection(db, 'proposals'), where('projectId', '==', projectId));
      const proposalsSnapshot = await getDocs(proposalsQuery);
      const batch = writeBatch(db);
      proposalsSnapshot.forEach(doc => {
        batch.delete(doc.ref);
      });
      await batch.commit();

      // Then, delete the project itself
      await deleteDoc(doc(db, 'projects', projectId));
      
      setProjects(projects.filter(p => p.id !== projectId));
      toast({
        title: "Proyecto eliminado",
        description: "El proyecto y todas sus propuestas han sido eliminados.",
      });
    } catch(error) {
      console.error("Error deleting project:", error);
      toast({
        title: "Error",
        description: "No se pudo eliminar el proyecto.",
        variant: "destructive",
      });
    }
  };
  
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
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-primary">{categoryMap[project.category] || 'Sin categoría'}</p>
                      <h2 className="font-bold text-lg">{project.title}</h2>
                      <p className="text-sm text-muted-foreground mt-1">
                        0 mensajes (0 nuevos) - Tipo: {budgetTypeMap[project.budget_type as keyof typeof budgetTypeMap]}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Publicado: {formatDistanceToNow(project.createdAt.toDate(), { addSuffix: true, locale: es })}
                      </p>
                       <div className="flex items-center gap-4 mt-4">
                         <Button asChild variant="link" className="px-0 h-auto">
                            <Link href={`/dashboard/client/projects/${project.id}/proposals`}>
                                <FileText className="mr-2 h-4 w-4" />
                                Ver Propuestas
                            </Link>
                         </Button>
                         <Button asChild variant="link" className="px-0 h-auto text-muted-foreground">
                            <Link href={`/dashboard/client/projects/${project.id}/proposals`}>
                                Ver todos los freelancers interesados
                            </Link>
                         </Button>
                       </div>
                    </div>
                    <AlertDialog>
                      <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                                  <MoreVertical className="h-5 w-5" />
                              </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => router.push(`/dashboard/client/projects/${project.id}/edit`)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <AlertDialogTrigger asChild>
                                  <DropdownMenuItem className="text-destructive">
                                      <Trash2 className="mr-2 h-4 w-4" />
                                      Eliminar
                                  </DropdownMenuItem>
                              </AlertDialogTrigger>
                          </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialogContent>
                          <AlertDialogHeader>
                          <AlertDialogTitle>¿Estás seguro de que quieres eliminar este proyecto?</AlertDialogTitle>
                          <AlertDialogDescription>
                              Esta acción no se puede deshacer. Se eliminará el proyecto y todas las propuestas asociadas permanentemente.
                          </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteProject(project.id)} className="bg-destructive hover:bg-destructive/90">
                            Eliminar
                          </AlertDialogAction>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Briefcase className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h2 className="mt-4 text-xl font-semibold">No tienes proyectos publicados</h2>
                  <p className="mt-2 text-muted-foreground">¡Publica tu primer proyecto para empezar a recibir propuestas!</p>
                  <Button className="mt-6" onClick={() => router.push('/signup/client/category')}>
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
