
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Briefcase, DollarSign, Users } from "lucide-react";
import { useRouter } from "next/navigation";

const stats = [
    { title: "Ingresos (mes)", value: "$2,350", icon: DollarSign },
    { title: "Clientes Activos", value: "3", icon: Users },
    { title: "Proyectos en Curso", value: "4", icon: Briefcase },
    { title: "Facturas Pendientes", value: "2", icon: BarChart },
];

export default function FreelancerDashboardPage() {
    const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Inicio</h1>
        <Button onClick={() => router.push('/dashboard/freelancer/projects')}>
            Registrar Proyecto
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

       <Card>
        <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">Aquí se mostrará la actividad reciente de tus proyectos y clientes.</p>
        </CardContent>
      </Card>

    </div>
  );
}
