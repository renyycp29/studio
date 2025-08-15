
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/lib/firebase';
import { collection, query, where, getDocs, serverTimestamp, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged, type User } from 'firebase/auth';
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
import { Loader2, Search, X, MessageSquare, User as UserIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface FreelancerProfile {
  uid: string;
  fullName: string;
  email: string;
  role?: string;
  skills?: string[];
  experience?: string;
  photoURL?: string;
  country?: string;
  category?: string;
  tagline?: string;
}

const categories = [
  { id: 'tech', name: 'Programación y Tecnología' },
  { id: 'design', name: 'Diseño y Multimedia' },
  { id: 'writing', name: 'Redacción y Traducción' },
  { id: 'marketing', name: 'Marketing Digital y Ventas' },
  { id: 'admin', name: 'Soporte Administrativo' },
  { id: 'legal', name: 'Legal' },
  { id: 'finance', name: 'Finanzas y Negocios' },
  { id: 'engineering', name: 'Ingeniería y Arquitectura' },
];

const countries = ["Colombia", "Argentina", "México", "Chile", "Perú", "España"];

export default function FindFreelancersPage() {
  const [allFreelancers, setAllFreelancers] = useState<FreelancerProfile[]>([]);
  const [filteredFreelancers, setFilteredFreelancers] = useState<FreelancerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');
  
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [selectedFreelancer, setSelectedFreelancer] = useState<FreelancerProfile | null>(null);
  const [messageContent, setMessageContent] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const q = query(collection(db, 'users'), where('role', '==', 'freelancer'));
          const querySnapshot = await getDocs(q);
          const freelancerList: FreelancerProfile[] = [];
          querySnapshot.forEach((doc) => {
            freelancerList.push({ uid: doc.id, ...doc.data() } as FreelancerProfile);
          });
          setAllFreelancers(freelancerList);
          setFilteredFreelancers(freelancerList);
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

  const handleApplyFilters = () => {
    let freelancers = [...allFreelancers];

    if (searchTerm) {
        const lowercasedTerm = searchTerm.toLowerCase();
        freelancers = freelancers.filter(f => 
            f.fullName.toLowerCase().includes(lowercasedTerm) ||
            f.role?.toLowerCase().includes(lowercasedTerm) ||
            f.skills?.some(s => s.toLowerCase().includes(lowercasedTerm))
        );
    }
    
    if (selectedCategory && selectedCategory !== 'all') {
        freelancers = freelancers.filter(f => f.category === selectedCategory);
    }

    if (selectedCountry && selectedCountry !== 'all') {
        freelancers = freelancers.filter(f => f.country === selectedCountry);
    }

    setFilteredFreelancers(freelancers);
  }
  
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedCountry('all');
    setFilteredFreelancers(allFreelancers);
  }
  
  const handleOpenChat = (freelancer: FreelancerProfile) => {
    setSelectedFreelancer(freelancer);
    setIsChatModalOpen(true);
  }

  const handleSendMessage = async () => {
    if (!user || !selectedFreelancer || !messageContent.trim()) return;

    try {
      const members = [user.uid, selectedFreelancer.uid].sort();
      const conversationQuery = query(collection(db, 'conversations'), where('members', '==', members));
      const conversationSnap = await getDocs(conversationQuery);

      let conversationId = '';

      if (conversationSnap.empty) {
        const newConvRef = await addDoc(collection(db, 'conversations'), {
          members: members,
          memberNames: {
            [user.uid]: user.displayName,
            [selectedFreelancer.uid]: selectedFreelancer.fullName,
          },
           memberPhotoURLs: {
            [user.uid]: user.photoURL,
            [selectedFreelancer.uid]: selectedFreelancer.photoURL,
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


  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
  
  const isFilterActive = searchTerm || (selectedCategory && selectedCategory !== 'all') || (selectedCountry && selectedCountry !== 'all');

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
                  <Input 
                    placeholder="Buscar por nombre o habilidad"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)} 
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-semibold">Actividad Profesional</Label>
                 <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                        <SelectValue placeholder="Todas las profesiones" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todas las profesiones</SelectItem>
                        {categories.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-semibold">Ubicación del freelancer</Label>
                 <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger>
                        <SelectValue placeholder="Todos los países" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todos los países</SelectItem>
                         {countries.map(country => (
                            <SelectItem key={country} value={country}>{country}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Button className="w-full" onClick={handleApplyFilters}>Aplicar filtros</Button>
                {isFilterActive && (
                     <Button className="w-full" variant="ghost" onClick={handleClearFilters}>
                        <X className="h-4 w-4 mr-2" />
                        Limpiar filtros
                    </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-3 space-y-6">
          {filteredFreelancers.length > 0 ? (
            filteredFreelancers.map((freelancer) => (
              <Card key={freelancer.uid} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {/* Columna Izquierda: Info básica */}
                    <div className="sm:col-span-2 flex gap-6">
                      <Avatar className="h-24 w-24 border-2 border-primary/20">
                        <AvatarImage src={freelancer.photoURL} alt={freelancer.fullName} />
                        <AvatarFallback className="text-3xl">{getInitials(freelancer.fullName)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h2 className="font-bold text-xl">{freelancer.fullName}</h2>
                        <p className="text-primary font-medium">{freelancer.tagline || freelancer.role}</p>
                        <p className="text-sm text-muted-foreground mt-1">{freelancer.country}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {freelancer.skills?.slice(0, 5).map(skill => (
                              <Badge key={skill} variant="secondary">{skill}</Badge>
                          ))}
                           {freelancer.skills && freelancer.skills.length > 5 && <Badge variant="outline">+{freelancer.skills.length - 5} más</Badge>}
                        </div>
                      </div>
                    </div>
                    {/* Columna Derecha: Acciones */}
                    <div className="flex flex-col items-start sm:items-end justify-between gap-4">
                      <Button className="w-full sm:w-auto" asChild>
                        <Link href={`/profile/${freelancer.uid}/contract`}>Contratar</Link>
                      </Button>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
                        <Button asChild variant="ghost" size="sm" className="w-full sm:w-auto justify-start sm:justify-center">
                            <Link href={`/profile/${freelancer.uid}`}>
                               <UserIcon className="mr-2 h-4 w-4" />
                               Ver Perfil
                            </Link>
                        </Button>
                         <Button variant="ghost" size="sm" className="w-full sm:w-auto justify-start sm:justify-center" onClick={() => handleOpenChat(freelancer)}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Enviar Mensaje
                        </Button>
                      </div>
                    </div>
                  </div>
                   {freelancer.experience && (
                     <div className="mt-6 border-t pt-4">
                       <h4 className="font-semibold text-sm mb-2">Experiencia</h4>
                       <p className="text-muted-foreground text-sm line-clamp-2">{freelancer.experience}</p>
                     </div>
                   )}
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
      
      <Dialog open={isChatModalOpen} onOpenChange={setIsChatModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enviar mensaje a {selectedFreelancer?.fullName}</DialogTitle>
            <DialogDescription>
              Inicia una conversación para discutir los detalles de tu proyecto.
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
