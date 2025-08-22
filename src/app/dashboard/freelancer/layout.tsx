
'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut, type User as FirebaseUser } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from 'firebase/firestore';
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Bell, MessageSquare, UserCircle, LogOut, ChevronDown, User, Users, FileText, BarChart2, Briefcase } from 'lucide-react';
import { Logo } from '@/components/icons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NotificationsPanel } from '@/components/layout/NotificationsPanel';
import { ChatPanel } from '@/components/layout/ChatPanel';

interface UserData {
    role?: string;
    fullName?: string;
    tagline?: string;
    category?: string;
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

export default function FreelancerDashboardLayout({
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
        variant: "success",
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
  
  const isLinkActive = (href: string) => pathname === href;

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
                            <Link href="/dashboard/freelancer" className={`px-3 py-2 rounded-md ${isLinkActive('/dashboard/freelancer') ? 'text-primary bg-accent' : 'text-muted-foreground hover:text-primary hover:bg-accent'}`}>Oportunidades</Link>
                            <Link href="/dashboard/freelancer/proposals" className={`px-3 py-2 rounded-md ${isLinkActive('/dashboard/freelancer/proposals') ? 'text-primary bg-accent' : 'text-muted-foreground hover:text-primary hover:bg-accent'}`}>Propuestas</Link>
                            
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className={`flex items-center gap-1 ${pathname.startsWith('/dashboard/freelancer/projects') ? 'text-primary' : 'text-muted-foreground'}`}>
                                        Mis proyectos
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/freelancer/projects')}>
                                       <Briefcase className="mr-2 h-4 w-4" />
                                       Proyectos Activos
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className={`flex items-center gap-1 ${pathname.startsWith('/dashboard/freelancer/invoices') || pathname.startsWith('/dashboard/freelancer/reports') ? 'text-primary' : 'text-muted-foreground'}`}>
                                        Mis finanzas
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/freelancer/invoices')}>
                                       <FileText className="mr-2 h-4 w-4" />
                                       Facturación
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => router.push('/dashboard/freelancer/reports')}>
                                        <BarChart2 className="mr-2 h-4 w-4" />
                                        Reportes
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                        </nav>
                    </div>
                     <div className="flex items-center gap-4">
                        {userData && (
                           <div className="hidden md:flex flex-col items-end text-sm">
                               <p className="font-semibold">{userData?.fullName || user?.displayName}</p>
                               <p className="text-xs text-primary">{categoryMap[userData.category as keyof typeof categoryMap] || userData.tagline}</p>
                           </div>
                        )}
                         <NotificationsPanel />
                         <ChatPanel />
                        
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-muted-foreground">
                                    <UserCircle className="h-6 w-6"/>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuItem onClick={() => router.push('/dashboard/freelancer/profile')}>
                                    <User className="mr-2 h-4 w-4" />
                                    Mi Perfil
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push('/dashboard/messages')}>
                                    <MessageSquare className="mr-2 h-4 w-4" />
                                    Mensajes
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push('/dashboard/freelancer/notifications')}>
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
            </div>
        </header>

      <main className="flex-1 flex flex-col bg-muted/40 p-6">
        {children}
      </main>
    </div>
  );
}
