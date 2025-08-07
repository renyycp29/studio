
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Briefcase, Search, PenTool, Megaphone, Code, BarChart3, Video, UserCheck, FileText, BadgeDollarSign } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

const categories: { name: string; icon: LucideIcon }[] = [
  { name: "Desarrollo y Tecnología", icon: Code },
  { name: "Diseño y Multimedia", icon: PenTool },
  { name: "Marketing y Ventas", icon: Megaphone },
  { name: "Redacción y Traducción", icon: BarChart3 },
  { name: "Soporte Administrativo", icon: UserCheck },
  { name: "Video y Animación", icon: Video },
];


export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Encuentra el talento ideal para tu proyecto
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-foreground/80 md:text-xl">
            Conecta con freelancers expertos en minutos. Publica tu proyecto y recibe propuestas de profesionales calificados al instante.
          </p>
          <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 sm:flex-row">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="¿Qué servicio necesitas?"
                className="w-full pl-10 h-12"
              />
            </div>
            <Button size="lg" className="h-12 bg-accent hover:bg-accent/90 text-accent-foreground">
              Buscar
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="font-headline text-3xl font-bold text-center">Explora talento por categoría</h2>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Card key={category.name} className="group text-center flex flex-col items-center justify-center p-6 hover:bg-primary/5 hover:border-primary/50 transition-all duration-300 cursor-pointer">
              <category.icon className="h-10 w-10 text-primary mb-4 transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-bold text-sm">{category.name}</h3>
            </Card>
          ))}
        </div>
      </section>

      <section className="w-full bg-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold text-center mb-12">¿Cómo funciona EasyWork?</h2>
          <Tabs defaultValue="clients" className="w-full max-w-3xl mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="clients">Para Clientes</TabsTrigger>
              <TabsTrigger value="freelancers">Para Freelancers</TabsTrigger>
            </TabsList>
            <TabsContent value="clients" className="mt-6">
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">1</div>
                  <div>
                    <h4 className="font-bold">Publica tu proyecto</h4>
                    <p className="text-muted-foreground">Describe lo que necesitas. Es gratis y solo toma unos minutos.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">2</div>
                  <div>
                    <h4 className="font-bold">Recibe propuestas</h4>
                    <p className="text-muted-foreground">Freelancers calificados te enviarán sus propuestas y cotizaciones.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">3</div>
                  <div>
                    <h4 className="font-bold">Contrata y colabora</h4>
                    <p className="text-muted-foreground">Elige al mejor candidato y gestiona el trabajo de forma segura en nuestra plataforma.</p>
                  </div>
                </li>
              </ul>
            </TabsContent>
            <TabsContent value="freelancers" className="mt-6">
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">1</div>
                  <div>
                    <h4 className="font-bold">Crea tu perfil</h4>
                    <p className="text-muted-foreground">Destaca tus habilidades, experiencia y portafolio para atraer clientes.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">2</div>
                  <div>
                    <h4 className="font-bold">Encuentra proyectos</h4>
                    <p className="text-muted-foreground">Busca trabajos que se ajusten a tus habilidades y envía propuestas atractivas.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">3</div>
                  <div>
                    <h4 className="font-bold">Trabaja y gana</h4>
                    <p className="text-muted-foreground">Completa los trabajos y recibe tu pago de forma segura a través de nuestra plataforma.</p>
                  </div>
                </li>
              </ul>
            </TabsContent>
          </Tabs>
        </div>
      </section>

    </div>
  );
}
