
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Award, Lock, Code, Brush, Megaphone, Tv, Database, ShoppingCart, Smartphone, Pencil, Clapperboard, AudioLines, BarChart, Search, Mail, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const features: { name: string; icon: LucideIcon }[] = [
  { name: "Consulta Gratuita", icon: CheckCircle },
  { name: "Garantía de satisfacción", icon: Award },
  { name: "Pagos protegidos", icon: Lock },
];

const skills = {
  programming: [
    { name: "Programación Web", icon: Code },
    { name: "WordPress", icon: Tv },
    { name: "E-commerce", icon: ShoppingCart },
    { name: "Programación de Apps. Android, iOS y otros", icon: Smartphone },
  ],
  design: [
    { name: "Diseño de logo", icon: Pencil },
    { name: "Diseño Web", icon: Brush },
    { name: "Ilustraciones", icon: Pencil },
    { name: "Edición de video", icon: Clapperboard },
    { name: "Edición de audio", icon: AudioLines },
  ],
  marketing: [
    { name: "Publicidad en Google, Facebook", icon: BarChart },
    { name: "SEO", icon: Search },
    { name: "Diseño Web", icon: Brush },
    { name: "Email Marketing", icon: Mail },
    { name: "Community Manager", icon: Users },
  ],
};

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

      <section className="w-full py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">DESCUBRE TALENTOS CON LAS HABILIDADES QUE NECESITAS</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
                <div>
                    <div className="inline-flex items-center gap-3 bg-blue-100 text-blue-800 rounded-full px-6 py-3">
                        <Code className="h-6 w-6"/>
                        <h3 className="font-bold text-lg">PROGRAMACIÓN</h3>
                    </div>
                    <ul className="mt-6 space-y-4">
                        {skills.programming.map(skill => (
                            <li key={skill.name}>
                                <Link href="/signup/client/category" className="flex items-center gap-3 text-muted-foreground hover:text-primary">
                                    <skill.icon className="h-5 w-5"/>
                                    <span>{skill.name}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div>
                    <div className="inline-flex items-center gap-3 bg-red-100 text-red-800 rounded-full px-6 py-3">
                        <Brush className="h-6 w-6"/>
                        <h3 className="font-bold text-lg">DISEÑO Y MULTIMEDIA</h3>
                    </div>
                    <ul className="mt-6 space-y-4">
                        {skills.design.map(skill => (
                            <li key={skill.name}>
                                <Link href="/signup/client/category" className="flex items-center gap-3 text-muted-foreground hover:text-primary">
                                    <skill.icon className="h-5 w-5"/>
                                    <span>{skill.name}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div>
                    <div className="inline-flex items-center gap-3 bg-green-100 text-green-800 rounded-full px-6 py-3">
                        <Megaphone className="h-6 w-6"/>
                        <h3 className="font-bold text-lg">MARKETING</h3>
                    </div>
                     <ul className="mt-6 space-y-4">
                        {skills.marketing.map(skill => (
                            <li key={skill.name}>
                                <Link href="/signup/client/category" className="flex items-center gap-3 text-muted-foreground hover:text-primary">
                                    <skill.icon className="h-5 w-5"/>
                                    <span>{skill.name}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="mt-12">
                <Button variant="outline" asChild>
                    <Link href="/signup/client/category">Descubre todas las habilidades</Link>
                </Button>
            </div>
        </div>
      </section>

      <section className="w-full py-20 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-12">¿TE AYUDAMOS?</h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
                <Card className="p-8">
                    <h3 className="font-bold text-lg text-primary">BUSCO TALENTOS</h3>
                    <p className="text-muted-foreground mt-2 mb-6">Elige el tipo de talento que necesitas según la categoría y alcance de tu proyecto.</p>
                    <div className="flex flex-col space-y-3">
                        <Link href="/signup/client/category" className="text-primary font-semibold hover:underline">Suma Desarrolladores IT a tu empresa</Link>
                        <Link href="/signup/client/category" className="text-primary font-semibold hover:underline">Encuentra un Freelancer</Link>
                        <Link href="#" className="text-primary font-semibold hover:underline">Planes y precios</Link>
                    </div>
                </Card>
                 <Card className="p-8">
                    <h3 className="font-bold text-lg text-primary">TRABAJA</h3>
                    <p className="text-muted-foreground mt-2 mb-6">Elige el tipo de trabajo que estás buscando según tu profesión y disponibilidad.</p>
                     <div className="flex flex-col space-y-3">
                        <Link href="/signup/freelancer/category" className="text-primary font-semibold hover:underline">Comienza como Developer</Link>
                        <Link href="/signup/freelancer/category" className="text-primary font-semibold hover:underline">Comienza como Freelancer</Link>
                        <Link href="#" className="text-primary font-semibold hover:underline">Planes y precios</Link>
                    </div>
                </Card>
                 <Card className="p-8">
                    <h3 className="font-bold text-lg text-primary">AYUDA</h3>
                    <p className="text-muted-foreground mt-2 mb-6">Resuelve tus dudas y obtén asistencia.</p>
                     <div className="flex flex-col space-y-3">
                        <Link href="#" className="text-primary font-semibold hover:underline">Centro de ayuda</Link>
                        <Link href="#" className="text-primary font-semibold hover:underline">Contáctanos</Link>
                    </div>
                </Card>
            </div>
        </div>
      </section>

    </div>
  );
}
