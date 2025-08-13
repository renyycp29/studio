
'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { collection, query, where, onSnapshot, orderBy, addDoc, serverTimestamp, doc, updateDoc, getDocs, writeBatch, deleteDoc } from 'firebase/firestore';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Send, MoreVertical, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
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

interface Conversation {
  id: string;
  members: string[];
  memberNames: { [key: string]: string };
  memberPhotoURLs: { [key: string]: string };
  lastMessage: string;
  lastMessageAt: any;
}

interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: any;
}

function MessagesContent() {
  const [user, setUser] = useState<User | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [isClearing, setIsClearing] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const conversationIdFromUrl = searchParams.get('conversationId');
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/login');
      } else {
        setUser(currentUser);
      }
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const q = query(
      collection(db, 'conversations'),
      where('members', 'array-contains', user.uid)
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const convos: Conversation[] = [];
      querySnapshot.forEach((doc) => {
        convos.push({ id: doc.id, ...doc.data() } as Conversation);
      });
      
      convos.sort((a, b) => {
        const dateA = a.lastMessageAt?.toDate() || 0;
        const dateB = b.lastMessageAt?.toDate() || 0;
        return dateB - dateA;
      });

      setConversations(convos);

      if (conversationIdFromUrl) {
        const conversationToSelect = convos.find(c => c.id === conversationIdFromUrl);
        setSelectedConversation(conversationToSelect || (convos.length > 0 ? convos[0] : null));
        
        if (!conversationToSelect && convos.length > 0) {
            router.replace('/dashboard/messages');
        }

      } else if (!selectedConversation && convos.length > 0) {
        setSelectedConversation(convos[0]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, conversationIdFromUrl, router]);

  useEffect(() => {
    if (selectedConversation) {
        setMessages([]); 
        const messagesQuery = query(
            collection(db, 'conversations', selectedConversation.id, 'messages'),
            orderBy('createdAt', 'asc')
        );
        const unsubscribe = onSnapshot(messagesQuery, (querySnapshot) => {
            const msgs: Message[] = [];
            querySnapshot.forEach((doc) => {
            msgs.push({ id: doc.id, ...doc.data() } as Message);
            });
            setMessages(msgs);
        });
        return () => unsubscribe();
    }
  }, [selectedConversation]);
  
   useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [messages]);


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedConversation || !newMessage.trim()) return;

    const messagesRef = collection(db, 'conversations', selectedConversation.id, 'messages');
    await addDoc(messagesRef, {
      senderId: user.uid,
      text: newMessage,
      createdAt: serverTimestamp(),
    });

    const conversationRef = doc(db, 'conversations', selectedConversation.id);
    await updateDoc(conversationRef, {
        lastMessage: newMessage,
        lastMessageAt: serverTimestamp(),
    });

    setNewMessage('');
  };

  const handleClearChat = async () => {
    if (!selectedConversation) return;
    setIsClearing(true);
    try {
        const messagesQuery = query(collection(db, 'conversations', selectedConversation.id, 'messages'));
        const messagesSnapshot = await getDocs(messagesQuery);
        const batch = writeBatch(db);
        messagesSnapshot.forEach(doc => {
            batch.delete(doc.ref);
        });
        await batch.commit();

        await updateDoc(doc(db, 'conversations', selectedConversation.id), {
            lastMessage: 'Chat limpiado',
            lastMessageAt: serverTimestamp(),
        });
        setMessages([]);
        toast({ title: 'Éxito', description: 'La conversación ha sido limpiada.' });
    } catch(e) {
        console.error("Error clearing chat: ", e);
        toast({ title: 'Error', description: 'No se pudo limpiar la conversación.', variant: 'destructive' });
    } finally {
        setIsClearing(false);
    }
  }

  const getOtherMemberInfo = (convo: Conversation) => {
    if (!user) return { name: '', uid: '', photoURL: '' };
    const otherMemberId = convo.members.find(id => id !== user.uid) || '';
    return {
      uid: otherMemberId,
      name: convo.memberNames[otherMemberId],
      photoURL: convo.memberPhotoURLs[otherMemberId]
    };
  };
  
  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
  
  const handleSelectConversation = (convo: Conversation) => {
    setSelectedConversation(convo);
    router.push(`/dashboard/messages?conversationId=${convo.id}`, { scroll: false });
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card className="h-full w-full border-0 rounded-none shadow-none flex overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] flex-1 min-h-0">
            {/* Conversations List */}
            <div className="col-span-1 border-r bg-muted/20 flex flex-col">
                <ScrollArea className="flex-1">
                <div className="p-2">
                    {conversations.map(convo => {
                    const otherMember = getOtherMemberInfo(convo);
                    return (
                        <button
                        key={convo.id}
                        onClick={() => handleSelectConversation(convo)}
                        className={cn(
                            'flex items-center gap-3 p-3 rounded-lg w-full text-left transition-colors',
                            selectedConversation?.id === convo.id ? 'bg-accent' : 'hover:bg-accent/50'
                        )}
                        >
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={otherMember.photoURL} alt={otherMember.name} />
                            <AvatarFallback>{getInitials(otherMember.name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className="font-semibold truncate">{otherMember.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{convo.lastMessage}</p>
                        </div>
                        {convo.lastMessageAt && (
                            <p className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDistanceToNow(convo.lastMessageAt.toDate(), { addSuffix: true, locale: es })}
                            </p>
                        )}
                        </button>
                    );
                    })}
                </div>
                </ScrollArea>
            </div>
            {/* Chat Window */}
            <div className="col-span-1 flex flex-col min-h-0">
                {selectedConversation && user ? (
                <>
                    <div className="p-4 border-b flex items-center justify-between gap-3 bg-background">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={getOtherMemberInfo(selectedConversation).photoURL} />
                                <AvatarFallback>{getInitials(getOtherMemberInfo(selectedConversation).name)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-bold">{getOtherMemberInfo(selectedConversation).name}</p>
                            </div>
                        </div>
                        <AlertDialog>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-5 w-5" />
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Limpiar conversación
                                    </DropdownMenuItem>
                                </AlertDialogTrigger>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Esta acción eliminará permanentemente todos los mensajes de esta conversación. No se puede deshacer.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction onClick={handleClearChat} disabled={isClearing}>
                                    {isClearing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Continuar
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                    <ScrollArea className="flex-1 bg-slate-50">
                    <div className="p-6 space-y-4">
                        {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn('flex items-end gap-2', {
                            'justify-end': msg.senderId === user.uid,
                            })}
                        >
                            {msg.senderId !== user.uid &&
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={getOtherMemberInfo(selectedConversation).photoURL} />
                                <AvatarFallback>{getInitials(getOtherMemberInfo(selectedConversation).name)}</AvatarFallback>
                            </Avatar>
                            }
                            <div
                            className={cn('rounded-lg p-3 max-w-xs lg:max-w-md shadow-sm', {
                                'bg-primary text-primary-foreground': msg.senderId === user.uid,
                                'bg-background': msg.senderId !== user.uid,
                            })}
                            >
                            <p className="text-sm">{msg.text}</p>
                            </div>
                        </div>
                        ))}
                         <div ref={messagesEndRef} />
                    </div>
                    </ScrollArea>
                    <div className="p-4 border-t bg-background">
                    <form onSubmit={handleSendMessage} className="relative">
                        <Input
                        placeholder="Escribe un mensaje..."
                        className="pr-12"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        />
                        <Button type="submit" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                        <Send className="h-4 w-4" />
                        </Button>
                    </form>
                    </div>
                </>
                ) : (
                <div className="flex flex-1 items-center justify-center text-muted-foreground bg-slate-50">
                    <p>{conversations.length > 0 ? "Selecciona una conversación para empezar a chatear." : "No tienes conversaciones."}</p>
                </div>
                )}
            </div>
        </div>
    </Card>
  );
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="flex h-full items-center justify-center"><Loader2 className="h-16 w-16 animate-spin text-primary" /></div>}>
      <MessagesContent />
    </Suspense>
  );
}
