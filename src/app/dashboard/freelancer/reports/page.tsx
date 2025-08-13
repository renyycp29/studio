
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useEffect, useState, useMemo } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Loader2, Users, DollarSign, Receipt } from "lucide-react";
import { useRouter } from "next/navigation";

interface Invoice {
    id: string;
    amount: number;
    status: 'pagada' | 'pendiente';
    paidAt: Timestamp; 
    clientId: string;
    clientName: string;
}

const generateMonthlyData = (invoices: Invoice[], year: number, clientId: string) => {
    const monthlyData = Array.from({ length: 12 }, (_, i) => ({
        name: new Date(year, i).toLocaleString('es-ES', { month: 'short' }),
        total: 0,
    }));
    
    let filteredInvoices = invoices.filter(inv => inv.status === 'pagada' && inv.paidAt);
    
    if (clientId !== 'all') {
        filteredInvoices = filteredInvoices.filter(inv => inv.clientId === clientId);
    }

    filteredInvoices.forEach(invoice => {
        const date = invoice.paidAt.toDate();
        if (date.getFullYear() === year) {
            const monthIndex = date.getMonth();
            monthlyData[monthIndex].total += invoice.amount;
        }
    });
    
    // Capitalize first letter of month name
    monthlyData.forEach(d => d.name = d.name.charAt(0).toUpperCase() + d.name.slice(1));

    return monthlyData;
};

const availableYears = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);


export default function FreelancerReportsPage() {
    const [allInvoices, setAllInvoices] = useState<Invoice[]>([]);
    const [clients, setClients] = useState<{ id: string, name: string }[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [selectedClientId, setSelectedClientId] = useState('all');
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if(currentUser) {
                setUser(currentUser);
                fetchInvoices(currentUser);
            } else {
                setLoading(false);
                router.push('/login');
            }
        });
        return () => unsubscribe();
    }, []);

    const fetchInvoices = async (currentUser: User) => {
        setLoading(true);
        try {
            const q = query(collection(db, 'invoices'), where('freelancerId', '==', currentUser.uid));
            const querySnapshot = await getDocs(q);
            const userInvoices: Invoice[] = [];
            const uniqueClients = new Map<string, string>();

            querySnapshot.forEach((doc) => {
                const invoice = { id: doc.id, ...doc.data() } as Invoice;
                userInvoices.push(invoice);
                if (invoice.clientId && invoice.clientName) {
                    uniqueClients.set(invoice.clientId, invoice.clientName);
                }
            });
            
            setAllInvoices(userInvoices);
            setClients(Array.from(uniqueClients, ([id, name]) => ({ id, name })));

        } catch (error) {
            console.error("Error fetching invoices for reports:", error);
        } finally {
            setLoading(false);
        }
    };
    
    const chartData = useMemo(() => generateMonthlyData(allInvoices, selectedYear, selectedClientId), [allInvoices, selectedYear, selectedClientId]);
    
    const yearStats = useMemo(() => {
        const filteredInvoices = allInvoices.filter(inv => {
            return inv.status === 'pagada' && 
                   inv.paidAt && 
                   inv.paidAt.toDate().getFullYear() === selectedYear &&
                   (selectedClientId === 'all' || inv.clientId === selectedClientId);
        });

        const totalRevenue = filteredInvoices.reduce((sum, inv) => sum + inv.amount, 0);
        const clientCount = clients.length;
        const avgRevenue = clientCount > 0 ? allInvoices.reduce((sum, inv) => sum + inv.amount, 0) / clientCount : 0;
        
        return {
            totalRevenue,
            clientCount,
            avgRevenue
        }
    }, [allInvoices, selectedYear, selectedClientId, clients]);


    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
        <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
                <h1 className="text-3xl font-bold">Reportes de Ingresos</h1>
                <p className="text-muted-foreground">Analiza tus ingresos y rendimiento.</p>
            </div>
            <div className="flex gap-2">
                <Select value={selectedClientId} onValueChange={setSelectedClientId}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filtrar por cliente" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todos los clientes</SelectItem>
                        {clients.map(client => (
                             <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                    <SelectTrigger className="w-[120px]">
                        <SelectValue placeholder="Año" />
                    </SelectTrigger>
                    <SelectContent>
                        {availableYears.map(year => (
                            <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Ingresos Totales ({selectedYear})</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${yearStats.totalRevenue.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">Filtrado por cliente: {clients.find(c => c.id === selectedClientId)?.name || 'Todos'}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total de Clientes</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{yearStats.clientCount}</div>
                    <p className="text-xs text-muted-foreground">Clientes únicos en total</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Ingreso Promedio / Cliente</CardTitle>
                    <Receipt className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${yearStats.avgRevenue.toLocaleString(undefined, {maximumFractionDigits: 2})}</div>
                    <p className="text-xs text-muted-foreground">Promedio histórico</p>
                </CardContent>
            </Card>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Reporte de Ingresos Mensuales</CardTitle>
                <CardDescription>Un resumen de tus ganancias mensuales para el año y cliente seleccionados.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={chartData}>
                        <XAxis
                        dataKey="name"
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        />
                        <YAxis
                        stroke="#888888"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `$${value}`}
                        />
                        <Tooltip
                            cursor={{ fill: 'hsl(var(--muted))' }}
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                return (
                                    <div className="rounded-lg border bg-background p-2 shadow-sm">
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="flex flex-col space-y-1">
                                                <span className="text-[0.70rem] uppercase text-muted-foreground">Mes</span>
                                                <span className="font-bold text-muted-foreground">{payload[0].payload.name}</span>
                                            </div>
                                            <div className="flex flex-col space-y-1">
                                                <span className="text-[0.70rem] uppercase text-muted-foreground">Total</span>
                                                <span className="font-bold">${payload[0].value?.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                )
                                }
                                return null
                            }}
                        />
                        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
        </div>
    );
}
