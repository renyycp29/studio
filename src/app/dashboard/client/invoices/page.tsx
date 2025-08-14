
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Eye, Download, Send, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import Link from 'next/link';

interface Invoice {
  id: string;
  freelancerName: string;
  projectTitle: string;
  amount: number;
  status: 'pagada' | 'pendiente';
  createdAt: Timestamp;
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    pagada: "secondary",
    pendiente: "destructive",
}

export default function ClientInvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        try {
          const q = query(collection(db, 'invoices'), where('clientId', '==', user.uid));
          const querySnapshot = await getDocs(q);
          const userInvoices: Invoice[] = [];
          querySnapshot.forEach((doc) => {
            userInvoices.push({ id: doc.id, ...doc.data() } as Invoice);
          });
          setInvoices(userInvoices);
        } catch (error) {
          console.error("Error fetching invoices:", error);
        } finally {
          setLoading(false);
        }
      } else {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold">Facturación</h1>
            <p className="text-muted-foreground">Revisa el historial de tus pagos y facturas.</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Todas las facturas</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Proyecto</TableHead>
                        <TableHead>Freelancer</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {invoices.length > 0 ? (
                        invoices.map(invoice => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">{invoice.projectTitle}</TableCell>
                                <TableCell>{invoice.freelancerName}</TableCell>
                                <TableCell>{format(invoice.createdAt.toDate(), 'dd MMM, yyyy')}</TableCell>
                                <TableCell>${invoice.amount.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[invoice.status] || 'default'} className="capitalize">{invoice.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right flex gap-2 justify-end">
                                     <Button asChild variant="outline" size="sm">
                                        <Link href={`/dashboard/client/invoices/${invoice.id}`}>
                                            <Eye className="mr-2 h-4 w-4" /> Ver Detalle
                                        </Link>
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Download className="mr-2 h-4 w-4" /> Descargar
                                    </Button>
                                    {invoice.status === 'pendiente' && (
                                        <Button size="sm">
                                            <DollarSign className="mr-2 h-4 w-4" /> Realizar Pago
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={6} className="h-24 text-center">
                                No tienes facturas generadas.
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
