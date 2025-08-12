
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Loader2, MessageSquare } from "lucide-react";
import { collection, getDocs, query, orderBy, Timestamp, doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";

interface Project {
  id: string;
  title: string;
  description: string;
  budget_type: 'fixed' | 'hourly';
  budget_amount: number;
  skills: string[];
  createdAt: Timestamp;
  clientId: string;
  clientName?: string; 
}

export default function FreelancerDashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const projectsQuery = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(projectsQuery);
        
        const projectsList = await Promise.all(querySnapshot.docs.map(async (projectDoc) => {
          const projectData = projectDoc.data() as Omit<Project, 'id' | 'clientName'>;
          let clientName = 'Cliente Anónimo';

          if (projectData.clientId) {
            const clientDocRef = doc(db, 'users', projectData.clientId);
            const clientDocSnap = await getDoc(clientDocRef);
            if (clientDocSnap.exists()) {
              clientName = clientDocSnap.data().fullName || 'Cliente Anónimo';
            }
          }

          return {
            id: projectDoc.id,
            ...projectData,
            clientName: clientName
          } as Project;
        }));

        setProjects(projectsList);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const budgetTypeMap = {
    fixed: "Precio fijo",
    hourly: "Por hora"
  };
  
  const handleContactClient = (clientName: string | undefined) => {
    // This would open the chat modal with the client
    // For now, we'll just log it.
    alert(`Iniciando chat con ${clientName || 'el cliente'}`);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Oportunidades laborales</h1>
      
       <Card className="mb-6 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle>Genera tu Hoja de Vida Profesional</CardTitle>
          <CardDescription>Crea un CV profesional basado en tu perfil con un solo clic y descárgalo en PDF.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => router.push('/dashboard/freelancer/resume')}>
            Ir a mi Hoja de Vida
          </Button>
        </CardContent>
      </Card>

      <Tabs defaultValue="explore">
        <TabsList>
          <TabsTrigger value="for-you">Para ti</TabsTrigger>
          <TabsTrigger value="explore">Explorar</TabsTrigger>
        </TabsList>
        <TabsContent value="for-you">
          <Card>
            <CardContent className="p-12 text-center">
              <h2 className="mt-4 text-xl font-semibold">Próximamente</h2>
              <p className="mt-2 text-muted-foreground">Estamos trabajando en un sistema de recomendaciones personalizado.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="explore" className="space-y-4">
          {loading ? (
             <div className="flex justify-center items-center py-20">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
          ) : projects.length > 0 ? (
            projects.map((project) => (
              <Card key={project.id}>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>
                    Publicado por <span className="font-semibold text-primary">{project.clientName}</span> - {formatDistanceToNow(project.createdAt.toDate(), { addSuffix: true, locale: es })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm font-semibold">Presupuesto</p>
                      <p className="text-lg font-bold text-green-600">${project.budget_amount.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">({budgetTypeMap[project.budget_type]})</span></p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => handleContactClient(project.clientName)}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Contactar
                        </Button>
                        <Button>Aplicar ahora</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <h2 className="mt-4 text-xl font-semibold">No hay proyectos disponibles</h2>
                <p className="mt-2 text-muted-foreground">Vuelve a revisar más tarde para ver nuevas oportunidades.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
