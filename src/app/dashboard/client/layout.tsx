
'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut, type User as FirebaseUser } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from 'firebase/firestore';
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bell, MessageSquare, UserCircle, LogOut, ChevronDown, FileText, BarChart2, Trash2, Briefcase } from 'lucide-react';
import { Logo } from '@/components/icons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger
} from "@/components/ui/dropdown-menu";
import { NotificationsPanel } from '@/components/layout/NotificationsPanel';
import { ChatPanel } from '@/components/layout/ChatPanel';

interface UserData {
    role?: string;
    fullName?: string;
}

export default function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if(currentUser) {
        setUser(currentUser);
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
            setUserData(userDoc.data() as UserData);
        }
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "¡Sesión cerrada!",
        description: "Has cerrado sesión exitosamente.",
      });
      router.push('/');
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo cerrar la sesión. Inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };
  
  const isLinkActive = (href: string) => pathname.includes(href);

  return (
    <div className="flex flex-col min-h-screen">
       <header className="bg-background border-b sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                     <div className="flex items-center gap-6">
                       <Link href="/" className="flex items-center gap-2">
                           <Logo />
                           <span className="sr-only">EasyWork</span>
                       </Link>
                        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className={`flex items-center gap-1 ${isLinkActive('/dashboard/client/hire') ? 'text-primary' : 'text-muted-foreground'}`}>
                                        Contrata
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => router.push('/signup/client/category')}>Publica un proyecto</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/client/find-freelancers')}>Encuentra freelancers</DropdownMenuItem>
                                    <DropdownMenuItem>Listas de talento</DropdownMenuItem>
                                    <DropdownMenuItem>Mi equipo</DropdownMenuItem>
                                    <DropdownMenuItem>Incorporación directa de talentos</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className={`flex items-center gap-1 ${isLinkActive('/dashboard/client/projects') || isLinkActive('/dashboard/client/contracts') ? 'text-primary' : 'text-muted-foreground'}`}>
                                        Mis proyectos
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/client/projects')}>
                                        <Briefcase className="mr-2 h-4 w-4" />
                                        Proyectos Publicados
                                    </DropdownMenuItem>
                                     <DropdownMenuItem onClick={() => router.push('/dashboard/client/contracts')}>
                                        <FileText className="mr-2 h-4 w-4" />
                                        Contratos
                                    </DropdownMenuItem>
                                     <DropdownMenuItem onClick={() => router.push('/dashboard/client/projects/deleted')}>
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Eliminados
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className={`flex items-center gap-1 ${pathname.startsWith('/dashboard/client/invoices') || pathname.startsWith('/dashboard/client/reports') ? 'text-primary' : 'text-muted-foreground'}`}>
                                        Finanzas
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/client/invoices')}>
                                        <FileText className="mr-2 h-4 w-4" />
                                        Facturación
                                    </DropdownMenuItem>
                                     <DropdownMenuItem onClick={() => router.push('/dashboard/client/reports')}>
                                        <BarChart2 className="mr-2 h-4 w-4" />
                                        Reportes
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                        </nav>
                    </div>
                     <div className="flex items-center gap-4">
                        <div className="hidden md:flex flex-col items-end text-sm">
                            <p className="font-semibold">{userData?.fullName || user?.displayName}</p>
                            <p className="text-xs text-muted-foreground">Cliente</p>
                        </div>
                        <NotificationsPanel />
                        <ChatPanel />
                        
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-muted-foreground">
                                    <UserCircle className="h-6 w-6"/>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuItem onClick={() => router.push('/dashboard/client/profile')}>
                                    Mi Perfil
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push('/dashboard/messages')}>
                                    <MessageSquare className="mr-2 h-4 w-4" />
                                    Mensajes
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push('/dashboard/client/notifications')}>
                                    <Bell className="mr-2 h-4 w-4" />
                                    Notificaciones
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Cerrar Sesión</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                     </div>
                </div>
                 <div className="flex items-center gap-8 text-sm pt-2 pb-4">
                    <Link href="#" className="text-primary font-semibold">Como Cliente</Link>
                    <Button variant="default" size="sm" onClick={() => router.push('/signup/client/category')}>Publica un proyecto</Button>
                </div>
            </div>
        </header>

      <main className="flex-1 flex flex-col bg-muted/40 p-6">
        {children}
      </main>
    </div>
  );
}
