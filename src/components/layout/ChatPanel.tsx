
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { MessageSquare, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

const mockConversations = [
  { id: 1, name: 'Alice', avatar: 'https://placehold.co/100x100.png', lastMessage: 'Perfecto, lo reviso y te comento.', unread: 2 },
  { id: 2, name: 'Bob', avatar: 'https://placehold.co/100x100.png', lastMessage: '¿Podrías enviarme el archivo de nuevo?', unread: 0 },
  { id: 3, name: 'Charlie', avatar: 'https://placehold.co/100x100.png', lastMessage: 'Gracias por la rápida respuesta.', unread: 0 },
];

const mockMessages = {
  1: [
    { sender: 'Alice', text: 'Hola, ¿cómo va el proyecto?' },
    { sender: 'me', text: '¡Hola Alice! Todo bien, avanzando según lo planeado.' },
    { sender: 'Alice', text: 'Genial. Te envié los últimos mockups.' },
    { sender: 'me', text: 'Perfecto, lo reviso y te comento.' },
  ],
  2: [
    { sender: 'Bob', text: '¿Podrías enviarme el archivo de nuevo?' },
  ],
   3: [
    { sender: 'Charlie', text: 'Gracias por la rápida respuesta.' },
  ],
};


export function ChatPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(mockConversations[0]?.id || null);

  const selectedConversation = mockConversations.find(c => c.id === selectedConversationId);
  const messages = selectedConversationId ? (mockMessages as any)[selectedConversationId] : [];

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <>
      <Button onClick={() => setIsOpen(true)} variant="ghost" size="icon" className="text-muted-foreground relative">
        <MessageSquare className="h-5 w-5" />
        {mockConversations.some(c => c.unread > 0) && (
            <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
        )}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl h-[70vh] p-0">
          <div className="grid grid-cols-1 md:grid-cols-3 h-full">
            {/* Conversations List */}
            <div className="col-span-1 border-r bg-muted/20 flex flex-col">
              <DialogHeader className="p-4 border-b">
                <DialogTitle>Mensajes</DialogTitle>
              </DialogHeader>
              <ScrollArea className="flex-1">
                 <div className="p-2">
                    {mockConversations.map(convo => (
                    <button
                        key={convo.id}
                        onClick={() => setSelectedConversationId(convo.id)}
                        className={cn(
                        'flex items-center gap-3 p-3 rounded-lg w-full text-left transition-colors',
                        selectedConversationId === convo.id ? 'bg-accent' : 'hover:bg-accent/50'
                        )}
                    >
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={convo.avatar} alt={convo.name} />
                            <AvatarFallback>{getInitials(convo.name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className="font-semibold truncate">{convo.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{convo.lastMessage}</p>
                        </div>
                        {convo.unread > 0 && (
                            <div className="bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {convo.unread}
                            </div>
                        )}
                    </button>
                    ))}
                 </div>
              </ScrollArea>
            </div>
            {/* Chat Window */}
            <div className="col-span-2 flex flex-col h-full">
              {selectedConversation ? (
                <>
                  <div className="p-4 border-b flex items-center gap-3">
                     <Avatar className="h-10 w-10">
                        <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.name} />
                        <AvatarFallback>{getInitials(selectedConversation.name)}</AvatarFallback>
                    </Avatar>
                     <div>
                        <p className="font-bold">{selectedConversation.name}</p>
                        <p className="text-xs text-green-500">En línea</p>
                    </div>
                  </div>
                  <ScrollArea className="flex-1 p-6">
                    <div className="space-y-4">
                        {messages.map((msg: any, index: number) => (
                        <div
                            key={index}
                            className={cn('flex items-end gap-2', {
                            'justify-end': msg.sender === 'me',
                            })}
                        >
                            {msg.sender !== 'me' && <Avatar className="h-8 w-8"><AvatarImage src={selectedConversation.avatar} /><AvatarFallback>{getInitials(selectedConversation.name)}</AvatarFallback></Avatar>}
                            <div
                            className={cn(
                                'rounded-lg p-3 max-w-xs lg:max-w-md',
                                {
                                'bg-primary text-primary-foreground': msg.sender === 'me',
                                'bg-muted': msg.sender !== 'me',
                                }
                            )}
                            >
                            <p className="text-sm">{msg.text}</p>
                            </div>
                        </div>
                        ))}
                    </div>
                  </ScrollArea>
                  <div className="p-4 border-t">
                     <div className="relative">
                        <Input placeholder="Escribe un mensaje..." className="pr-12" />
                        <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 items-center justify-center text-muted-foreground">
                  <p>Selecciona una conversación para empezar a chatear.</p>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
