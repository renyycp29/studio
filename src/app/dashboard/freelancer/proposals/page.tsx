
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const mockProposals = [
  { id: 'proj1', title: 'Desarrollo de una tienda online con Shopify', date: 'Hace 2 días', status: 'Enviada' },
  { id: 'proj2', title: 'Diseño de logo para Startup de Tech', date: 'Hace 5 días', status: 'Revisada' },
  { id: 'proj3', title: 'Consultoría SEO para E-commerce', date: 'Hace 1 semana', status: 'Aceptada' },
  { id: 'proj4', title: 'Creación de contenido para redes sociales', date: 'Hace 2 semanas', status: 'Declinada' },
];

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    Enviada: "outline",
    Revisada: "default",
    Aceptada: "secondary", // Usaremos secondary para algo positivo como 'aceptada'
    Declinada: "destructive"
}


export default function FreelancerProposalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Mis Propuestas</h1>
        <p className="text-muted-foreground">Aquí puedes ver y gestionar las propuestas que has enviado.</p>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Historial de propuestas</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Proyecto</TableHead>
                        <TableHead>Fecha de envío</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead><span className="sr-only">Acciones</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockProposals.length > 0 ? (
                        mockProposals.map(proposal => (
                            <TableRow key={proposal.id}>
                                <TableCell className="font-medium">{proposal.title}</TableCell>
                                <TableCell>{proposal.date}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[proposal.status] || 'default'}>
                                        {proposal.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>Ver Propuesta</DropdownMenuItem>
                                            <DropdownMenuItem>Retirar Propuesta</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={4} className="h-24 text-center">
                                No has enviado ninguna propuesta todavía.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

    </div>
  );
}
