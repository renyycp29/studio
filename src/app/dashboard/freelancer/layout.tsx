
'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Home, User, Briefcase, LogOut, UserCircle, ChevronDown, Users, FileText, BarChart, FileSignature } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname, useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut, type User as FirebaseUser } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { useEffect, useState } from 'react';
import { Logo } from '@/components/icons';


export default function FreelancerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<FirebaseUser | null>(null);

   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if(currentUser) {
        setUser(currentUser);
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
  
  const getPageTitle = () => {
    if (pathname.includes('profile')) return 'Mi Perfil';
    if (pathname.includes('opportunities')) return 'Oportunidades';
    if (pathname.includes('clients')) return 'Mis Clientes';
    if (pathname.includes('projects')) return 'Mis Proyectos';
    if (pathname.includes('invoices')) return 'Facturación';
    if (pathname.includes('reports')) return 'Reportes';
    return 'Inicio';
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-muted/40">
        <Sidebar collapsible="offcanvas">
            <SidebarHeader>
                <Link href="/" className="block">
                    <Logo />
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname === '/dashboard/freelancer'} tooltip="Inicio">
                            <Link href="/dashboard/freelancer"><Home /> <span>Inicio</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname.includes('/dashboard/freelancer/opportunities')} tooltip="Oportunidades">
                            <Link href="/dashboard/freelancer/opportunities"><Briefcase /> <span>Oportunidades</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                     <SidebarSeparator />
                     <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname.includes('/dashboard/freelancer/clients')} tooltip="Clientes">
                            <Link href="/dashboard/freelancer/clients"><Users /> <span>Mis Clientes</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                     <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname.includes('/dashboard/freelancer/projects')} tooltip="Proyectos">
                            <Link href="/dashboard/freelancer/projects"><FileSignature /> <span>Mis Proyectos</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                     <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname.includes('/dashboard/freelancer/invoices')} tooltip="Facturación">
                            <Link href="/dashboard/freelancer/invoices"><FileText /> <span>Facturación</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                     <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname.includes('/dashboard/freelancer/reports')} tooltip="Reportes">
                            <Link href="/dashboard/freelancer/reports"><BarChart /> <span>Reportes</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
             <SidebarFooter>
                <SidebarMenu>
                     <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname.includes('/dashboard/freelancer/profile')} tooltip="Perfil">
                            <Link href="/dashboard/freelancer/profile"><User /> <span>Mi Perfil</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
             </SidebarFooter>
        </Sidebar>
        <div className="flex flex-col flex-1">
           <header className="bg-white border-b sticky top-0 z-10">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                     <div className="md:hidden">
                        <SidebarTrigger />
                    </div>
                    <div className="flex-1 text-center font-semibold text-lg">
                        {getPageTitle()}
                    </div>
                   <div className="flex items-center gap-4">
                        {user && (
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="flex items-center gap-2">
                                <UserCircle className="h-6 w-6 text-muted-foreground" />
                                 <span className="hidden md:inline">{user.displayName || user.email}</span>
                                 <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => router.push('/dashboard/freelancer/profile')}>
                                    <User className="mr-2 h-4 w-4" />
                                    <span>Perfil</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Cerrar Sesión</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                   </div>
                </div>
            </header>
            <main className="flex-1 p-6">
                {children}
            </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
