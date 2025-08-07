'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ClientRegisterPage() {
  return (
    <div className="container mx-auto max-w-4xl">
      <div className="mb-8">
        <Link href="/signup/client/category" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Link>
      </div>
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          Formulario de Registro para Clientes
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Este es el formulario de registro final.
        </p>
      </div>
    </div>
  );
}
