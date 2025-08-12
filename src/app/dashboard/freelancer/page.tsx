
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";

const mockOpportunities = [
  {
    level: "JUNIOR",
    title: "Database Administrator (DBA) - Only Hispanic Latam",
    language: "Inglés intermedio",
    salary: "USD $2000 - $2300",
    type: "REMOTO",
    skills: ["Python", "MongoDB", "MySQL", "PostgreSQL", "Amazon Web Services", "Google Cloud Platform", "data-interpretation", "data-analytics", "Database"],
  },
  {
    level: "MANAGER",
    title: "Paid Search & Google Suite Manager",
    language: "Inglés intermedio alto",
    salary: "USD $2300 - $2500",
    type: "REMOTO",
    skills: ["marketing", "seo", "copywriting", "google-adwords", "advertising-on-google-facebook", "Social Media Optimization", "YouTube"],
  },
  {
    level: "SENIOR",
    title: "Fullstack Developer (Only Hispanic Latam)",
    language: "Inglés básico",
    salary: "USD $1000",
    type: "REMOTO",
    skills: ["Inteligencia Artificial", "REST API", "Web design responsivo", "CSS3", "HTML5", "Next.js", "React.js", "Express.js", "Node.js", "API", "PostgreSQL", "MySQL", "WordPress"],
  },
  {
    level: "SENIOR",
    title: "Fullstack PHP Developer (Buenos Aires only)",
    language: "Inglés básico",
    salary: "USD $1800 - $2000",
    type: "HIBRIDO",
    skills: ["Docker", "Git", "PostgreSQL", "SQL", "HTML", "JavaScript", "Laravel", "PHP"],
  }
];

export default function FreelancerDashboardPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Oportunidades laborales</h1>
      
      <Tabs defaultValue="explore">
        <TabsList>
          <TabsTrigger value="for-you">Para ti</TabsTrigger>
          <TabsTrigger value="explore">Explorar</TabsTrigger>
        </TabsList>
        <TabsContent value="for-you">
          <p className="text-muted-foreground">Contenido para "Para ti" próximamente.</p>
        </TabsContent>
        <TabsContent value="explore" className="space-y-4">
           <h2 className="text-lg font-semibold">Posiciones disponibles</h2>
          {mockOpportunities.map((opp, index) => (
            <Card key={index}>
              <CardContent className="p-6 grid md:grid-cols-4 gap-4 items-start">
                <div className="md:col-span-3 space-y-3">
                  <p className="text-xs font-semibold text-primary uppercase">{opp.level}</p>
                  <h3 className="text-xl font-bold">{opp.title}</h3>
                  <p className="text-sm text-muted-foreground">Requisitos • {opp.language}</p>
                   <div className="flex flex-wrap gap-2">
                    {opp.skills.map(skill => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div className="text-right space-y-1">
                   <p className="text-lg font-bold text-green-600">{opp.salary}</p>
                   <p className="text-sm text-muted-foreground">{opp.type}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
      
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <span>Genera tu Hoja de Vida</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Crea una hoja de vida profesional basada en la información de tu perfil con un solo clic. Puedes visualizarla y descargarla en formato PDF.
          </p>
          <Button onClick={() => router.push('/dashboard/freelancer/resume')}>
            Generar Hoja de Vida
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
