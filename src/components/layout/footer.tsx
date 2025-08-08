
"use client";

import Link from "next/link";
import { Logo } from "@/components/icons";
import { Twitter, Github, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    // This code runs only on the client, preventing hydration mismatch
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-5">
        <div className="col-span-2 md:col-span-1">
          <Link href="/">
            <Logo />
            <span className="sr-only">EasyWork</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            Conectando talento con oportunidades.
          </p>
        </div>
        <div>
          <h3 className="font-headline font-semibold">Para Clientes</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Cómo contratar</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Publicar un proyecto</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Buscar freelancers</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-headline font-semibold">Para Freelancers</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Cómo encontrar trabajo</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Crear perfil</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Explorar proyectos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-headline font-semibold">Compañía</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Sobre nosotros</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Blog</Link></li>
            <li><Link href="#" className="text-muted-foreground hover:text-primary">Contacto</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto flex flex-col items-center justify-between border-t px-4 py-6 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          {year && `© ${year} EasyWork. Todos los derechos reservados.`}
        </p>
        <div className="mt-4 flex space-x-4 sm:mt-0">
          <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter size={20} /></Link>
          <Link href="#" className="text-muted-foreground hover:text-primary"><Github size={20} /></Link>
          <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin size={20} /></Link>
        </div>
      </div>
    </footer>
  );
}
