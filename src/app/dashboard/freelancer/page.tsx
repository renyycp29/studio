
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FreelancerDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Inicio</h1>
      <Card>
        <CardHeader>
          <CardTitle>Bienvenido a tu panel de freelancer</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Aquí podrás gestionar tu perfil, ver oportunidades de trabajo y mucho más.</p>
          <p className="mt-4">Usa el menú de la izquierda para navegar.</p>
        </CardContent>
      </Card>
    </div>
  );
}
