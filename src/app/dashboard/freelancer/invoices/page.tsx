
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const mockInvoices = [
    // Data de ejemplo, se reemplazará con datos de Firebase
];

export default function FreelancerInvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold">Facturación</h1>
            <p className="text-muted-foreground">Crea y gestiona tus facturas.</p>
        </div>
        <Button>
            <Plus className="mr-2 h-4 w-4" />
            Generar Factura
        </Button>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Todas las facturas</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Número</TableHead>
                        <TableHead>Cliente</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead><span className="sr-only">Acciones</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockInvoices.length > 0 ? (
                        mockInvoices.map(invoice => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">#0001</TableCell>
                                <TableCell>Client Name</TableCell>
                                <TableCell>15 de Ago, 2024</TableCell>
                                <TableCell>$1,200.00</TableCell>
                                <TableCell>
                                    <Badge variant="destructive">Pendiente</Badge>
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
                                            <DropdownMenuItem>Ver</DropdownMenuItem>
                                            <DropdownMenuItem>Descargar PDF</DropdownMenuItem>
                                            <DropdownMenuItem>Registrar Pago</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No has generado ninguna factura todavía.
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
