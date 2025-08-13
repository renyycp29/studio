
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Info } from 'lucide-react';
import { auth } from '@/lib/firebase';
import type { User } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';


const categories = [
  {
    id: 'tech',
    title: 'Programación y Tecnología',
    description: 'Programación de sitios webs, ecommerce y apps mobile.',
  },
  {
    id: 'design',
    title: 'Diseño y Multimedia',
    description: 'Logos, diseño de sitios web, videos, ilustraciones, etc',
  },
  {
    id: 'writing',
    title: 'Redacción y Traducción',
    description: 'Editores, redactores y traductores para web y artículos.',
  },
  {
    id: 'marketing',
    title: 'Marketing Digital y Ventas',
    description: 'Manejo y publicidad en redes, posicionamiento y emails.',
  },
  {
    id: 'admin',
    title: 'Soporte Administrativo',
    description: 'Asistencia virtual, data entry, atención al cliente.',
  },
  {
    id: 'legal',
    title: 'Legal',
    description: 'Asesoría legal, redacción de contratos, etc.',
  },
  {
    id: 'finance',
    title: 'Finanzas y Negocios',
    description: 'Consultoría de negocios, contabilidad, etc.',
  },
  {
    id: 'engineering',
    title: 'Ingeniería y Arquitectura',
    description: 'Planos, modelado 3D, etc.',
  },
];

export default function CategorySelectionPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleNext = () => {
    if (selectedCategory) {
      if (user) {
         // If user is logged in, go straight to post project
        router.push(`/signup/client/post-project?category=${selectedCategory}`);
      } else {
        // If not logged in, go to register
        router.push(`/signup/client/register?category=${selectedCategory}`);
      }
    }
  };

  const getBackLink = () => {
    if (user) {
      return '/dashboard/client/projects';
    }
    return '/signup';
  }

  return (
    <div className="container mx-auto max-w-6xl py-12">
       <div className="mb-8">
        <Link href={getBackLink()} className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver
        </Link>
      </div>
      <div className="text-center mb-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Publica Gratis tu proyecto
        </h1>
      </div>
      
      <Progress value={33} className="w-full max-w-lg mx-auto mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
           <h2 className="font-headline text-2xl font-bold mb-6">Elige la categoría en la que neesitas</h2>
          <RadioGroup value={selectedCategory ?? undefined} onValueChange={setSelectedCategory} className="space-y-4">
            {categories.map((category) => (
              <Label key={category.id} htmlFor={category.id} className="block">
                <Card className="p-6 cursor-pointer hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:ring-2 has-[:checked]:ring-primary/50">
                  <div className="flex items-start gap-4">
                    <RadioGroupItem value={category.id} id={category.id} className="mt-1" />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{category.title}</h3>
                      <p className="text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                </Card>
              </Label>
            ))}
          </RadioGroup>
        </div>
        <div className="md:col-span-1">
          <Card className="bg-primary/5 border-primary/20 p-6 sticky top-24">
            <div className="flex items-start gap-4">
              <Info className="h-6 w-6 text-primary mt-1" />
              <div>
                <h4 className="font-bold text-primary">Utiliza las categorías y subcategorías para orientar mejor tu búsqueda de profesionales.</h4>
                <p className="mt-2 text-foreground/80">
                  Cuánto más precisa sea tu selección, más fácil será para el freelancer adecuado encontrar tu proyecto.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
      
      <div className="mt-12 flex justify-end">
        <Button size="lg" onClick={handleNext} disabled={!selectedCategory}>
            Siguiente
        </Button>
      </div>
    </div>
  );
}
