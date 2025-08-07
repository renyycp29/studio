"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/icons";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            <Button variant="ghost" asChild>
              <Link href="/login">Ingresa</Link>
            </Button>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
              <Link href="/signup">Regístrate</Link>
            </Button>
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
                  <Button variant="outline" asChild>
                    <Link href="/login" onClick={() => setIsMenuOpen(false)}>Ingresa</Link>
                  </Button>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                    <Link href="/signup" onClick={() => setIsMenuOpen(false)}>Regístrate</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
