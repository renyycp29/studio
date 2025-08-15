
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp, doc, deleteDoc, writeBatch, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { MoreVertical, Briefcase, Loader2, FileText, Trash2, Edit, Undo2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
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
import { Badge } from '@/components/ui/badge';

interface Project {
  id: string;
  title: string;
  budget_type: string;
  budget_amount: number;
  category: string;
  createdAt: Timestamp;
  status: 'open' | 'in-progress' | 'completed' | 'deleted';
  contractStatus?: 'active' | 'completed' | 'cancelled' | 'pending-client-approval' | 'in-dispute';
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

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" | "warning" | "success" } = {
    open: "default",
    'in-progress': "warning",
    completed: "success",
    deleted: 'destructive',
    cancelled: 'warning',
};

const statusText: { [key: string]: string } = {
    open: "Abierto",
    'in-progress': "En progreso",
    completed: "Completado",
    deleted: "Eliminado",
    cancelled: 'Cancelado',
};

export default function ClientProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);

  const fetchProjects = async (currentUser: User) => {
    try {
        const projectsQuery = query(
          collection(db, 'projects'), 
          where('clientId', '==', currentUser.uid),
          where('status', 'in', ['open', 'in-progress', 'completed'])
        );
        const projectsSnapshot = await getDocs(projectsQuery);
        const userProjects: Project[] = [];
        
        for (const projectDoc of projectsSnapshot.docs) {
            const projectData = { id: projectDoc.id, ...projectDoc.data() } as Project;

            if (projectData.status === 'in-progress') {
                const contractsQuery = query(
                    collection(db, 'contracts'),
                    where('projectId', '==', projectDoc.id)
                );
                const contractsSnapshot = await getDocs(contractsQuery);
                if (!contractsSnapshot.empty) {
                    const contractData = contractsSnapshot.docs[0].data();
                    projectData.contractStatus = contractData.status;
                }
            }
            userProjects.push(projectData);
        }

        setProjects(userProjects.sort((a, b) => b.createdAt.toDate().getTime() - a.createdAt.toDate().getTime()));
    } catch (error) {
        console.error("Error fetching projects:", error);
    } finally {
        setLoading(false);
    }
  }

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


  const handleDeleteProject = async (projectId: string) => {
    try {
      const projectRef = doc(db, 'projects', projectId);
      await updateDoc(projectRef, { status: 'deleted' });
      
      setProjects(projects.filter(p => p.id !== projectId));
      toast({
        title: "Proyecto movido a la papelera",
        description: "Puedes restaurarlo desde la sección 'Eliminados'.",
      });
    } catch(error) {
      console.error("Error soft deleting project:", error);
      toast({
        title: "Error",
        description: "No se pudo eliminar el proyecto.",
        variant: "destructive",
      });
    }
  };

  const handleReleaseProject = async (projectId: string) => {
     try {
      const projectRef = doc(db, 'projects', projectId);
      await updateDoc(projectRef, { status: 'open' });
      
      toast({
        title: "¡Proyecto Liberado!",
        description: "El proyecto ha sido publicado de nuevo y está abierto a propuestas.",
      });
      fetchProjects(user!);
    } catch(error) {
       console.error("Error releasing project:", error);
      toast({
        title: "Error",
        description: "No se pudo liberar el proyecto.",
        variant: "destructive",
      });
    }
  }
  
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
        <div className="space-y-6">
            {projects.length > 0 ? (
              projects.map((project) => {
                const displayStatus = project.contractStatus === 'cancelled' ? 'cancelled' : project.status;

                return (
                    <Card key={project.id}>
                        <CardHeader className="flex flex-row justify-between items-start p-6">
                            <div>
                                <p className="text-sm font-semibold text-primary">{categoryMap[project.category] || 'Sin categoría'}</p>
                                <h2 className="font-bold text-lg">{project.title}</h2>
                            </div>
                            <Badge variant={statusVariant[displayStatus]} className="capitalize">{statusText[displayStatus]}</Badge>
                        </CardHeader>
                        <CardContent className="p-6 pt-0">
                            <div className="border-t pt-4">
                                <p className="text-sm text-muted-foreground mt-1">
                                    0 mensajes (0 nuevos) - Tipo: {budgetTypeMap[project.budget_type as keyof typeof budgetTypeMap]}
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Publicado: {formatDistanceToNow(project.createdAt.toDate(), { addSuffix: true, locale: es })}
                                </p>
                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center gap-4">
                                        <Button asChild variant="link" className="px-0 h-auto">
                                            <Link href={`/dashboard/client/projects/${project.id}/proposals`}>
                                                <FileText className="mr-2 h-4 w-4" />
                                                Ver Propuestas
                                            </Link>
                                        </Button>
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
                                             {displayStatus === 'cancelled' && (
                                                <DropdownMenuItem onClick={() => handleReleaseProject(project.id)}>
                                                    <Undo2 className="mr-2 h-4 w-4" />
                                                    Liberar Proyecto
                                                </DropdownMenuItem>
                                             )}
                                            <DropdownMenuSeparator />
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
                                            Esta acción moverá el proyecto a la papelera.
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
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
              })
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
    </>
  );
}
