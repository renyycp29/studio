
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons";
import { Menu, UserCircle, LogOut } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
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


export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUserRole(userDoc.data().role);
        }
      } else {
        setUserRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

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

  const handleDashboardClick = () => {
    if (userRole === 'freelancer') {
      router.push('/dashboard/freelancer');
    } else if (userRole === 'client') {
      router.push('/dashboard/client/projects');
    }
  };

  const handleProfileClick = () => {
    if (userRole === 'freelancer') {
      router.push('/dashboard/freelancer/profile');
    } else {
      // Logic for client profile if it exists
    }
  }

  // Prevents hydration errors
  if (loading) {
    return (
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center px-4">
           <div className="mr-6 flex items-center">
              <Link href="/" className="flex items-center space-x-2">
                <Logo />
                <span className="sr-only">EasyWork</span>
              </Link>
            </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-6 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
            <span className="sr-only">EasyWork</span>
          </Link>
        </div>

        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          <Button variant="ghost" asChild>
            <Link href="/signup/client/category">Quiero contratar</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/signup/freelancer/category">Quiero trabajar</Link>
          </Button>
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-4">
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
                      {userRole === 'freelancer' ? 'Oportunidades' : 'Mis Proyectos'}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleProfileClick} disabled={userRole !== 'freelancer'}>Mi Perfil</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-500">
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

          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80%]">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b pb-4">
                  <Link href="/" onClick={() => setIsMenuOpen(false)}>
                    <Logo />
                    <span className="sr-only">EasyWork</span>
                  </Link>
                </div>
                <nav className="flex flex-col space-y-4 py-6">
                  <Link href="/signup/client/category" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Quiero contratar</Link>
                  <Link href="/signup/freelancer/category" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Quiero trabajar</Link>
                </nav>
                 <div className="mt-auto flex flex-col space-y-2 border-t pt-6">
                    {user ? (
                          <>
                              <div className="text-center mb-2 font-medium">{user.displayName || user.email}</div>
                              <Button variant="outline" onClick={() => { handleDashboardClick(); setIsMenuOpen(false); }}>
                                  Mi Panel
                              </Button>
                              <Button variant="destructive" onClick={() => { handleLogout(); setIsMenuOpen(false); }}>
                                  Cerrar Sesión
                              </Button>
                          </>
                      ) : (
                          <>
                              <Button variant="outline" asChild>
                                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>Ingresa</Link>
                              </Button>
                              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                                  <Link href="/signup" onClick={() => setIsMenuOpen(false)}>Regístrate</Link>
                              </Button>
                          </>
                      )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
