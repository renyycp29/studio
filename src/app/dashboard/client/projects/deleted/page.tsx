
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp, doc, deleteDoc, writeBatch, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Trash2, RotateCcw } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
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
  category: string;
  createdAt: Timestamp;
  status: 'open' | 'in-progress' | 'completed' | 'deleted';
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

export default function DeletedProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        fetchDeletedProjects(currentUser);
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  const fetchDeletedProjects = async (currentUser: User) => {
    try {
        const q = query(
          collection(db, 'projects'), 
          where('clientId', '==', currentUser.uid),
          where('status', '==', 'deleted')
        );
        const querySnapshot = await getDocs(q);
        const userProjects: Project[] = [];
        querySnapshot.forEach((doc) => {
          userProjects.push({ id: doc.id, ...doc.data() } as Project);
        });
        setProjects(userProjects);
    } catch (error) {
        console.error("Error fetching deleted projects:", error);
    } finally {
        setLoading(false);
    }
  }

  const handleRestoreProject = async (projectId: string) => {
    try {
        const projectRef = doc(db, 'projects', projectId);
        await updateDoc(projectRef, { status: 'open' });
        setProjects(projects.filter(p => p.id !== projectId));
        toast({ title: "Proyecto Restaurado", description: "El proyecto ha vuelto a tu lista principal." });
    } catch (error) {
        console.error("Error restoring project:", error);
        toast({ title: "Error", description: "No se pudo restaurar el proyecto.", variant: "destructive" });
    }
  };

  const handlePermanentDelete = async (projectId: string) => {
     try {
      const proposalsQuery = query(collection(db, 'proposals'), where('projectId', '==', projectId));
      const proposalsSnapshot = await getDocs(proposalsQuery);
      const batch = writeBatch(db);
      proposalsSnapshot.forEach(doc => {
        batch.delete(doc.ref);
      });
      
      const projectRef = doc(db, 'projects', projectId);
      batch.delete(projectRef);
      
      await batch.commit();
      
      setProjects(projects.filter(p => p.id !== projectId));
      toast({
        title: "Proyecto eliminado permanentemente",
        description: "El proyecto y todas sus propuestas han sido eliminados.",
      });
    } catch(error) {
      console.error("Error deleting project permanently:", error);
      toast({
        title: "Error",
        description: "No se pudo eliminar el proyecto.",
        variant: "destructive",
      });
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
    <>
      <h1 className="text-3xl font-bold mb-8">Proyectos Eliminados</h1>
      <div className="space-y-6">
        {projects.length > 0 ? (
          projects.map((project) => (
            <Card key={project.id}>
              <CardContent className="p-6 flex justify-between items-center">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-primary">{categoryMap[project.category] || 'Sin categoría'}</p>
                  <h2 className="font-bold text-lg">{project.title}</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Eliminado: {formatDistanceToNow(project.createdAt.toDate(), { addSuffix: true, locale: es })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleRestoreProject(project.id)}>
                        <RotateCcw className="mr-2 h-4 w-4" />
                        Restaurar
                    </Button>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Eliminar Permanentemente
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>¿Estás absolutamente seguro?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Esta acción no se puede deshacer. Se eliminará el proyecto y todas sus propuestas para siempre.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handlePermanentDelete(project.id)} className="bg-destructive hover:bg-destructive/90">
                                Sí, eliminar permanentemente
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Trash2 className="mx-auto h-12 w-12 text-muted-foreground" />
              <h2 className="mt-4 text-xl font-semibold">La papelera está vacía</h2>
              <p className="mt-2 text-muted-foreground">No tienes proyectos eliminados.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
