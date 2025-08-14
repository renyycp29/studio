
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Loader2, MessageSquare } from "lucide-react";
import { collection, getDocs, query, orderBy, Timestamp, doc, getDoc, serverTimestamp, addDoc, where, updateDoc } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";
import { useEffect, useState, useCallback } from "react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import type { User } from 'firebase/auth';


interface Project {
  id: string;
  title: string;
  description: string;
  budget_type: 'fixed' | 'hourly';
  budget_amount: number;
  skills: string[];
  category: string;
  createdAt: Timestamp;
  clientId: string;
  clientName?: string; 
  clientPhotoURL?: string;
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

const ProjectCard = ({ project, onContact }: { project: Project, onContact: (project: Project) => void }) => {
    const budgetTypeMap = {
        fixed: "Precio fijo",
        hourly: "Por hora"
    };

    return (
        <Card key={project.id}>
            <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>
                    Publicado por <span className="font-semibold text-primary">{project.clientName}</span> - {formatDistanceToNow(project.createdAt.toDate(), { addSuffix: true, locale: es })}
                    <br />
                    Categoría: <span className="font-medium">{categoryMap[project.category] || 'Sin categoría'}</span>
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
                        <Button variant="outline" onClick={() => onContact(project)}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Contactar
                        </Button>
                        <Button asChild>
                            <Link href={`/dashboard/freelancer/apply/${project.id}`}>
                            Aplicar ahora
                            </Link>
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
};


export default function FreelancerDashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [recommendedProjects, setRecommendedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Project | null>(null);
  const [messageContent, setMessageContent] = useState('');


  const fetchProjectData = useCallback(async (projectsQuery: any) => {
    const querySnapshot = await getDocs(projectsQuery);
    return Promise.all(querySnapshot.docs.map(async (projectDoc) => {
        const projectData = projectDoc.data() as Omit<Project, 'id' | 'clientName'>;
        let clientName = 'Cliente Anónimo';
        let clientPhotoURL = '';

        if (projectData.clientId) {
            const clientDocRef = doc(db, 'users', projectData.clientId);
            const clientDocSnap = await getDoc(clientDocRef);
            if (clientDocSnap.exists()) {
                const clientData = clientDocSnap.data();
                clientName = clientData.fullName || 'Cliente Anónimo';
                clientPhotoURL = clientData.photoURL || '';
            }
        }
        return {
            id: projectDoc.id,
            ...projectData,
            clientName,
            clientPhotoURL,
        } as Project;
    }));
  }, []);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
        setUser(currentUser);
        if (currentUser) {
            setLoading(true);
            try {
                // Fetch all projects for 'Explore' tab
                const allProjectsQuery = query(
                    collection(db, 'projects'), 
                    where('status', '==', 'open'),
                    orderBy('createdAt', 'desc')
                );
                const projectsList = await fetchProjectData(allProjectsQuery);
                setAllProjects(projectsList);

                // Fetch user category for 'For You' tab
                const userDocRef = doc(db, 'users', currentUser.uid);
                const userDocSnap = await getDoc(userDocRef);

                if (userDocSnap.exists()) {
                    const userData = userDocSnap.data();
                    if (userData.category) {
                        const recommendedQuery = query(
                            collection(db, 'projects'), 
                            where('status', '==', 'open'),
                            where('category', '==', userData.category),
                            orderBy('createdAt', 'desc')
                        );
                        const recommendedList = await fetchProjectData(recommendedQuery);
                        setRecommendedProjects(recommendedList);
                    }
                }
            } catch (error) {
                console.error("Error fetching projects:", error);
                toast({ title: "Error", description: "No se pudieron cargar los proyectos.", variant: "destructive" });
            } finally {
                setLoading(false);
            }
        } else {
            setLoading(false);
        }
    });
    return () => unsubscribe();
  }, [fetchProjectData, toast]);
  
  const handleOpenChat = (project: Project) => {
    setSelectedClient(project);
    setIsChatModalOpen(true);
  };
  
  const handleSendMessage = async () => {
    if (!user || !selectedClient || !messageContent.trim()) return;

    try {
      const members = [user.uid, selectedClient.clientId].sort();
      const conversationQuery = query(collection(db, 'conversations'), where('members', '==', members));
      const conversationSnap = await getDocs(conversationQuery);

      let conversationId = '';

      if (conversationSnap.empty) {
        const newConvRef = await addDoc(collection(db, 'conversations'), {
          members: members,
          memberNames: {
            [user.uid]: user.displayName,
            [selectedClient.clientId]: selectedClient.clientName,
          },
          memberPhotoURLs: {
            [user.uid]: user.photoURL,
            [selectedClient.clientId]: selectedClient.clientPhotoURL,
          },
          lastMessage: messageContent,
          lastMessageAt: serverTimestamp(),
        });
        conversationId = newConvRef.id;
      } else {
        conversationId = conversationSnap.docs[0].id;
         await updateDoc(doc(db, 'conversations', conversationId), {
            lastMessage: messageContent,
            lastMessageAt: serverTimestamp(),
        })
      }

      const messagesRef = collection(db, 'conversations', conversationId, 'messages');
      await addDoc(messagesRef, {
        senderId: user.uid,
        text: messageContent,
        createdAt: serverTimestamp(),
      });

      toast({ 
        title: "¡Mensaje enviado!", 
        description: "Tu mensaje ha sido enviado correctamente.",
        variant: 'success'
      });
      setIsChatModalOpen(false);
      setMessageContent('');
      router.push(`/dashboard/messages?conversationId=${conversationId}`);

    } catch (error) {
      console.error("Error sending message:", error);
      toast({ title: "Error", description: "No se pudo enviar el mensaje.", variant: "destructive" });
    }
  };


  return (
    <>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Oportunidades laborales</h1>

        <Tabs defaultValue="for-you">
          <TabsList>
            <TabsTrigger value="for-you">Para ti</TabsTrigger>
            <TabsTrigger value="explore">Explorar</TabsTrigger>
          </TabsList>
          <TabsContent value="for-you" className="space-y-4">
             {loading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
              </div>
            ) : recommendedProjects.length > 0 ? (
                recommendedProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} onContact={handleOpenChat} />
                ))
            ) : (
                <Card>
                    <CardContent className="p-12 text-center">
                    <h2 className="mt-4 text-xl font-semibold">No hay proyectos para ti</h2>
                    <p className="mt-2 text-muted-foreground">No hemos encontrado proyectos en tu categoría principal. ¡Revisa la sección Explorar!</p>
                    </CardContent>
                </Card>
            )}
          </TabsContent>
          <TabsContent value="explore" className="space-y-4">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
              </div>
            ) : allProjects.length > 0 ? (
              allProjects.map((project) => (
                 <ProjectCard key={project.id} project={project} onContact={handleOpenChat} />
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

      <Dialog open={isChatModalOpen} onOpenChange={setIsChatModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enviar mensaje a {selectedClient?.clientName}</DialogTitle>
            <DialogDescription>
              Inicia una conversación para discutir los detalles del proyecto.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Textarea 
              placeholder="Escribe tu mensaje aquí..." 
              className="min-h-[120px]" 
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button onClick={() => setIsChatModalOpen(false)} variant="outline">Cancelar</Button>
            <Button onClick={handleSendMessage}>Enviar Mensaje</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
