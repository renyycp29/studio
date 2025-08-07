import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Briefcase, Search, PenTool, Megaphone, Code, BarChart3, Video, UserCheck, FileText, BadgeDollarSign } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const categories: { name: string; icon: LucideIcon }[] = [
  { name: "Desarrollo y Tecnología", icon: Code },
  { name: "Diseño y Multimedia", icon: PenTool },
  { name: "Marketing y Ventas", icon: Megaphone },
  { name: "Redacción y Traducción", icon: BarChart3 },
  { name: "Soporte Administrativo", icon: UserCheck },
  { name: "Video y Animación", icon: Video },
];

const featuredProjects = [
  {
    title: "Desarrollo de E-commerce con Shopify",
    description: "Buscamos un desarrollador con experiencia en Shopify para crear una tienda online personalizada. El proyecto incluye diseño, configuración de productos y pasarelas de pago.",
    budget: "$1500 - $3000",
    skills: ["Shopify", "Liquid", "React", "Diseño Web"],
  },
  {
    title: "Campaña de Marketing de Contenidos",
    description: "Necesitamos un estratega de marketing para planificar y ejecutar una campaña de contenidos trimestral. El objetivo es aumentar el tráfico orgánico y la generación de leads.",
    budget: "$1000",
    skills: ["SEO", "Marketing de Contenidos", "Google Analytics"],
  },
  {
    title: "Diseño de Logotipo e Identidad de Marca",
    description: "Startup en el sector tecnológico busca un diseñador gráfico para crear un logotipo memorable y una guía de estilo de marca completa.",
    budget: "$500 - $800",
    skills: ["Diseño de Logotipo", "Adobe Illustrator", "Branding"],
  },
   {
    title: "Edición de Video para Redes Sociales",
    description: "Se busca editor de video para crear 10 videos cortos (reels/shorts) mensuales para Instagram y TikTok. Se proveerá el material en bruto.",
    budget: "$400/mes",
    skills: ["Adobe Premiere Pro", "After Effects", "Edición de Video"],
  },
];


export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full bg-primary/10 py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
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

      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="font-headline text-3xl font-bold text-center">Proyectos destacados</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex items-center text-primary font-bold mb-4">
                  <BadgeDollarSign className="h-5 w-5 mr-2" />
                  <span>{project.budget}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map(skill => (
                    <div key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary font-medium">
                      {skill}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button variant="outline">Ver más proyectos</Button>
        </div>
      </section>

      <section className="w-full bg-primary/10 py-20 md:py-24">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold">¿Listo para empezar?</h2>
            <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">Únete a miles de empresas y freelancers que ya están transformando su forma de trabajar.</p>
            <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">Quiero Contratar</Button>
                <Button size="lg" variant="secondary">Quiero Trabajar</Button>
            </div>
        </div>
      </section>
    </div>
  );
}
