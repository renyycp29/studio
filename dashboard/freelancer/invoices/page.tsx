
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, Download, Plus, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import html2pdf from 'html2pdf.js';

interface Invoice {
  id: string;
  clientName: string;
  projectTitle: string;
  amount: number;
  status: 'pagada' | 'pendiente';
  createdAt: Timestamp;
}

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    pagada: "secondary",
    pendiente: "destructive",
}

export default function FreelancerInvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        try {
          const q = query(collection(db, 'invoices'), where('freelancerId', '==', user.uid));
          const querySnapshot = await getDocs(q);
          const userInvoices: Invoice[] = [];
          querySnapshot.forEach((doc) => {
            userInvoices.push({ id: doc.id, ...doc.data() } as Invoice);
          });
          setInvoices(userInvoices);
        } catch (error) {
          console.error("Error fetching invoices:", error);
          toast({ title: "Error", description: "No se pudieron cargar las facturas.", variant: "destructive" });
        } finally {
          setLoading(false);
        }
      } else {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [router, toast]);
  
  const handleDownloadPdf = (invoiceId: string) => {
    // This is a simplified approach. In a real app, you'd fetch the invoice
    // data and render it to a hidden element before generating the PDF.
    const invoiceElement = document.createElement('div');
    invoiceElement.innerHTML = `<h1>Factura #${invoiceId}</h1><p>Contenido de la factura...</p>`;
    document.body.appendChild(invoiceElement);
    
    const opt = {
      margin: 1,
      filename: `factura-${invoiceId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().from(invoiceElement).set(opt).save().then(() => {
      document.body.removeChild(invoiceElement);
    });
  };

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
                        <TableHead>Proyecto</TableHead>
                        <TableHead>Cliente</TableHead>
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
                                <TableCell>{invoice.clientName}</TableCell>
                                <TableCell>{format(invoice.createdAt.toDate(), 'dd MMM, yyyy')}</TableCell>
                                <TableCell>${invoice.amount.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[invoice.status] || 'default'} className="capitalize">{invoice.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                     <div className="flex gap-2 justify-end">
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/dashboard/freelancer/invoices/${invoice.id}`}>
                                                <Eye className="mr-2 h-4 w-4" /> Ver
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" onClick={() => handleDownloadPdf(invoice.id)}>
                                            <Download className="mr-2 h-4 w-4" /> Descargar
                                        </Button>
                                    </div>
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
