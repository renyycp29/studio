
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc, Timestamp } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';
import { Loader2, ArrowLeft, Download, Mail, Phone, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Logo } from '@/components/icons';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { sendInvoiceEmail } from '@/ai/flows/send-invoice-email';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';


interface Invoice {
  id: string;
  clientName: string;
  clientId: string;
  freelancerName: string;
  freelancerId: string;
  projectTitle: string;
  amount: number;
  status: 'pagada' | 'pendiente';
  createdAt: Timestamp;
  paidAt?: Timestamp;
}

interface UserProfile {
    email: string;
    nit?: string;
    fullName?: string;
}

export default function InvoiceDetailPage() {
    const [invoice, setInvoice] = useState<Invoice | null>(null);
    const [client, setClient] = useState<UserProfile | null>(null);
    const [freelancer, setFreelancer] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [isSending, setIsSending] = useState(false);
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const invoiceId = params.invoiceId as string;

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (!user) {
                router.push('/login');
            }
        });
        return () => unsubscribe();
    }, [router]);

    useEffect(() => {
        if (invoiceId) {
            const fetchInvoiceDetails = async () => {
                setLoading(true);
                try {
                    const invoiceRef = doc(db, 'invoices', invoiceId);
                    const invoiceSnap = await getDoc(invoiceRef);

                    if (!invoiceSnap.exists()) {
                        toast({ title: "Error", description: "Factura no encontrada.", variant: "destructive" });
                        router.back();
                        return;
                    }
                    const invoiceData = { id: invoiceSnap.id, ...invoiceSnap.data() } as Invoice;
                    setInvoice(invoiceData);

                    // Fetch client and freelancer details
                    const clientRef = doc(db, 'users', invoiceData.clientId);
                    const freelancerRef = doc(db, 'users', invoiceData.freelancerId);
                    const [clientSnap, freelancerSnap] = await Promise.all([getDoc(clientRef), getDoc(freelancerRef)]);
                    
                    if (clientSnap.exists()) setClient(clientSnap.data() as UserProfile);
                    if (freelancerSnap.exists()) setFreelancer(freelancerSnap.data() as UserProfile);

                } catch (error) {
                    console.error("Error fetching invoice details:", error);
                    toast({ title: "Error", description: "No se pudieron cargar los detalles de la factura.", variant: "destructive" });
                } finally {
                    setLoading(false);
                }
            };
            fetchInvoiceDetails();
        }
    }, [invoiceId, router, toast]);
    
    const handleDownloadPdf = async () => {
        const html2pdf = (await import('html2pdf.js')).default;
        const element = document.getElementById('invoice-content');
        const opt = {
          margin: 0.5,
          filename: `factura-${invoiceId}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().from(element).set(opt).save();
    };

    const handleSendEmail = async () => {
      if (!invoice || !client || !freelancer) return;
      setIsSending(true);
      try {
        await sendInvoiceEmail({
          invoiceId: invoice.id,
          clientEmail: client.email,
          freelancerName: freelancer.fullName || 'un freelancer',
          invoiceAmount: invoice.amount,
          projectTitle: invoice.projectTitle,
        });
        toast({ title: "Éxito", description: "La factura ha sido enviada por correo electrónico al cliente." });
      } catch (error) {
        console.error("Error sending email:", error);
        toast({ title: "Error", description: "No se pudo enviar la factura por correo.", variant: "destructive" });
      } finally {
        setIsSending(false);
      }
    };


    if (loading) {
        return (
          <div className="flex justify-center items-center h-screen bg-muted">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
        );
    }

    if (!invoice) {
        return (
             <div className="flex justify-center items-center h-screen bg-muted">
                <p>Factura no encontrada.</p>
            </div>
        );
    }

    return (
        <div className="bg-muted min-h-screen">
            <div className="container mx-auto py-12 max-w-4xl">
                 <div className="mb-8 flex justify-between items-center no-print">
                    <Button variant="outline" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Volver a Facturas
                    </Button>
                    <div className="flex gap-2">
                        <Button onClick={handleDownloadPdf}>
                            <Download className="mr-2 h-4 w-4" />
                            Descargar PDF
                        </Button>
                         <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline">
                                <Mail className="mr-2 h-4 w-4" />
                                Enviar por Correo
                            </Button>
                          </AlertDialogTrigger>
                           <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>¿Confirmar envío de factura?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Se enviará una notificación por correo electrónico a <span className="font-bold">{client?.email}</span> para notificarle sobre esta factura.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction onClick={handleSendEmail} disabled={isSending}>
                                {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Enviar Correo
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>

                <Card id="invoice-content" className="p-8 shadow-lg">
                    <CardContent className="p-0">
                        {/* Header */}
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <Logo />
                                <p className="text-muted-foreground text-sm mt-2">Plataforma de Freelance</p>
                            </div>
                            <div className="text-right">
                                <h1 className="text-3xl font-bold text-primary">FACTURA</h1>
                                <p className="text-muted-foreground"># {invoice.id.substring(0,8)}</p>
                                {invoice.status === 'pagada' && (
                                    <p className="font-bold text-green-600 mt-2 text-xl">PAGADA</p>
                                )}
                            </div>
                        </div>
                        
                        <Separator className="my-8" />
                        
                        {/* Billed To and From */}
                        <div className="grid grid-cols-2 gap-8 mb-8">
                            <div>
                                <h2 className="font-semibold text-muted-foreground mb-2">FACTURAR A</h2>
                                <p className="font-bold text-lg">{invoice.clientName}</p>
                                {client?.nit && <p className="text-sm text-muted-foreground">NIT: {client.nit}</p>}
                                <p className="text-sm text-muted-foreground">{client?.email}</p>
                            </div>
                             <div className="text-right">
                                <h2 className="font-semibold text-muted-foreground mb-2">DE</h2>
                                <p className="font-bold text-lg">{invoice.freelancerName}</p>
                                {freelancer?.nit && <p className="text-sm text-muted-foreground">NIT: {freelancer.nit}</p>}
                                <p className="text-sm text-muted-foreground">{freelancer?.email}</p>
                            </div>
                        </div>

                         <div className="grid grid-cols-2 gap-8 mb-8">
                            <div>
                                <h2 className="font-semibold text-muted-foreground mb-2">FECHA DE EMISIÓN</h2>
                                <p>{format(invoice.createdAt.toDate(), 'dd MMMM, yyyy', { locale: es })}</p>
                            </div>
                             <div className="text-right">
                                <h2 className="font-semibold text-muted-foreground mb-2">FECHA DE PAGO</h2>
                                <p>{invoice.paidAt ? format(invoice.paidAt.toDate(), 'dd MMMM, yyyy', { locale: es }) : 'Pendiente'}</p>
                            </div>
                        </div>
                        
                        {/* Invoice Table */}
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[70%]">Descripción</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>
                                        <p className="font-medium">Servicios de Freelance</p>
                                        <p className="text-sm text-muted-foreground">{invoice.projectTitle}</p>
                                    </TableCell>
                                    <TableCell className="text-right">${invoice.amount.toLocaleString()}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                        
                        <Separator className="my-8" />

                        {/* Totals */}
                         <div className="flex justify-end">
                            <div className="w-full max-w-xs space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>${invoice.amount.toLocaleString()}</span>
                                </div>
                                 <div className="flex justify-between">
                                    <span className="text-muted-foreground">Impuestos (0%)</span>
                                    <span>$0.00</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>${invoice.amount.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                         <div className="mt-16 text-center text-xs text-muted-foreground">
                            <p>¡Gracias por tu negocio!</p>
                            <p>Si tienes alguna pregunta sobre esta factura, contáctanos.</p>
                            <div className="flex justify-center gap-4 mt-2">
                                <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> easywork@support.com</span>
                                <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> www.easywork.com</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

    