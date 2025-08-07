'use client';

import { ArrowLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function SignupPage() {
  return (
    <div className="container mx-auto max-w-4xl">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Link>
      </div>

      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          ¡Hola! ¿Qué te trae a EasyWork?
        </h1>
      </div>
      
      <div className="mt-12">
        <h2 className="font-headline text-2xl font-bold">Quiero contratar</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="flex cursor-pointer items-start gap-6 p-6 transition-all hover:shadow-lg hover:border-primary/50">
            <Image
              src="https://placehold.co/80x80.png"
              alt="Developers"
              width={80}
              height={80}
              className="rounded-full"
              data-ai-hint="man smiling"
            />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-primary">DEVELOPERS</h3>
              <p className="mt-1 text-muted-foreground">
                Contrata developers pre-seleccionado y certificados por un tiempo determinado.
              </p>
            </div>
            <ChevronRight className="h-6 w-6 text-muted-foreground self-center" />
          </Card>
          <Card className="flex cursor-pointer items-start gap-6 p-6 transition-all hover:shadow-lg hover:border-primary/50">
            <Image
              src="https://placehold.co/80x80.png"
              alt="Freelancers"
              width={80}
              height={80}
              className="rounded-full"
              data-ai-hint="woman smiling"
            />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-primary">FREELANCERS</h3>
              <p className="mt-1 text-muted-foreground">
                Contrata freelancers de diversas disciplinas por objetivos u horas.
              </p>
            </div>
             <ChevronRight className="h-6 w-6 text-muted-foreground self-center" />
          </Card>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-headline text-2xl font-bold">Quiero trabajar como</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="flex cursor-pointer items-start gap-6 p-6 transition-all hover:shadow-lg hover:border-primary/50">
            <Image
              src="https://placehold.co/80x80.png"
              alt="Developer"
              width={80}
              height={80}
              className="rounded-full"
              data-ai-hint="woman working"
            />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-primary">DEVELOPER</h3>
              <p className="mt-1 text-muted-foreground">
                Trabaja como developer por un tiempo determinado en empresas de USA y América Latina.
              </p>
            </div>
             <ChevronRight className="h-6 w-6 text-muted-foreground self-center" />
          </Card>
          <Card className="flex cursor-pointer items-start gap-6 p-6 transition-all hover:shadow-lg hover:border-primary/50">
            <Image
              src="https://placehold.co/80x80.png"
              alt="Freelancer"
              width={80}
              height={80}
              className="rounded-full"
              data-ai-hint="man working"
            />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-primary">FREELANCER</h3>
              <p className="mt-1 text-muted-foreground">
                Trabaja como freelancer por objetivos u horas en proyectos de diversas categorías.
              </p>
            </div>
             <ChevronRight className="h-6 w-6 text-muted-foreground self-center" />
          </Card>
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-muted-foreground">
          ¿Ya tienes una cuenta?{' '}
          <Link href="#" className="font-bold text-primary hover:underline">
            Ingresa aquí
          </Link>
        </p>
      </div>
    </div>
  );
}
