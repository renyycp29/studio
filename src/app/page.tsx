
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Award, Lock } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const features: { name: string; icon: LucideIcon }[] = [
  { name: "Consulta Gratuita", icon: CheckCircle },
  { name: "Garantía de satisfacción", icon: Award },
  { name: "Pagos protegidos", icon: Lock },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-primary/5 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="flex items-center gap-6 mb-4">
                {features.map((feature) => (
                  <div key={feature.name} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <feature.icon className="h-4 w-4 text-primary" />
                    <span>{feature.name}</span>
                  </div>
                ))}
              </div>
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Impulsa tu negocio con el mejor talento remoto de América Latina
              </h1>
              <p className="mt-6 text-lg text-foreground/80">
                Desarrolla tu negocio de manera rápida y segura. Te conectamos con miles de talentos en tu idioma y zona horaria.
              </p>
              <div className="mt-8 flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/signup/client/category">Quiero contratar</Link>
                </Button>
                <Button size="lg" variant="ghost" asChild>
                  <Link href="/signup/freelancer/category">¿Quieres trabajar? <ArrowRight className="ml-2" /></Link>
                </Button>
              </div>
            </div>
             <div className="hidden md:grid grid-cols-3 gap-4 relative">
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                <div className="relative pt-8 pl-8">
                    <Image src="https://placehold.co/150x150.png" alt="Talent 1" width={150} height={150} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="woman professional" />
                </div>
                <div className="relative -mt-4">
                     <Image src="https://placehold.co/150x150.png" alt="Talent 2" width={150} height={150} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="man glasses" />
                </div>
                 <div className="relative pt-12 pr-4">
                    <Image src="https://placehold.co/150x150.png" alt="Talent 3" width={150} height={150} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="smiling person" />
                </div>
                 <div className="relative -mt-10 ml-20 col-span-1">
                    <Image src="https://placehold.co/150x150.png" alt="Talent 4" width={150} height={150} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="woman smiling" />
                </div>
                 <div className="relative mt-4 ml-4 col-span-1">
                   <Image src="https://placehold.co/150x150.png" alt="Talent 5" width={150} height={150} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="man computer" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* The content below was removed based on user request but now restored. */}
    </div>
  );
}
