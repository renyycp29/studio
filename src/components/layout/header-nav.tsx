
'use client';

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserCircle, LogOut } from "lucide-react";
import type { User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { signOut } from "firebase/auth";

interface HeaderNavProps {
    user: User | null;
    userRole: string | null;
    isMobile?: boolean;
    onLinkClick?: () => void;
}

export function HeaderNav({ user, userRole, isMobile = false, onLinkClick }: HeaderNavProps) {
    const router = useRouter();
    const { toast } = useToast();
    
    const handleLogout = async () => {
        try {
          await signOut(auth);
          toast({
            title: "¡Sesión cerrada!",
            description: "Has cerrado sesión exitosamente.",
          });
          onLinkClick?.();
          router.push('/');
        } catch (error) {
          toast({
            title: "Error",
            description: "No se pudo cerrar la sesión. Inténtalo de nuevo.",
            variant: "destructive",
          });
        }
    };

    const handleDashboardClick = () => {
        if (userRole === 'freelancer') {
            router.push('/dashboard/freelancer');
        } else if (userRole === 'client') {
            router.push('/dashboard/client/projects');
        }
        onLinkClick?.();
    };

    const handleProfileClick = () => {
        if (userRole === 'freelancer') {
            router.push('/dashboard/freelancer/profile');
        } else if (userRole === 'client') {
            router.push('/dashboard/client/profile');
        }
        onLinkClick?.();
    };

    const hireLink = user && userRole === 'client' ? '/dashboard/client/projects' : '/signup/client/category';
    const workLink = user && userRole === 'freelancer' ? '/dashboard/freelancer' : '/signup/freelancer/category';

    if (isMobile) {
        return (
            <>
                <nav className="flex flex-col space-y-4 py-6">
                    <Link href={hireLink} className="text-lg font-medium" onClick={onLinkClick}>Quiero contratar</Link>
                    <Link href={workLink} className="text-lg font-medium" onClick={onLinkClick}>Quiero trabajar</Link>
                </nav>
                <div className="mt-auto flex flex-col space-y-2 border-t pt-6">
                    {user ? (
                        <>
                            <div className="text-center mb-2 font-medium">{user.displayName || user.email}</div>
                            <Button variant="outline" onClick={handleDashboardClick}>
                                Mi Panel
                            </Button>
                            <Button variant="destructive" onClick={handleLogout}>
                                Cerrar Sesión
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button variant="outline" asChild>
                                <Link href="/login" onClick={onLinkClick}>Ingresa</Link>
                            </Button>
                            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                                <Link href="/signup" onClick={onLinkClick}>Regístrate</Link>
                            </Button>
                        </>
                    )}
                </div>
            </>
        )
    }

    return (
        <>
            <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
                <Button variant="ghost" asChild>
                    <Link href={hireLink}>Quiero contratar</Link>
                </Button>
                <Button variant="ghost" asChild>
                    <Link href={workLink}>Quiero trabajar</Link>
                </Button>
            </nav>
            <nav className="hidden items-center space-x-2 md:flex">
            {user ? (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2">
                        <UserCircle className="h-6 w-6" />
                        {user.displayName || user.email}
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleDashboardClick}>
                        Mi Panel
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleProfileClick}>Mi Perfil</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Cerrar Sesión</span>
                    </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                ) : (
                <>
                    <Button variant="ghost" asChild>
                    <Link href="/login">Ingresa</Link>
                    </Button>
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                    <Link href="/signup">Regístrate</Link>
                    </Button>
                </>
                )}
            </nav>
        </>
    );
}
