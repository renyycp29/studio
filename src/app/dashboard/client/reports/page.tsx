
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

interface Invoice {
    id: string;
    amount: number;
    freelancerId: string;
    createdAt: Timestamp;
}

const generateMonthlyData = (invoices: Invoice[], year: number) => {
    const monthlyData = Array.from({ length: 12 }, (_, i) => ({
        name: new Date(year, i).toLocaleString('es-ES', { month: 'short' }),
        total: 0,
    }));

    invoices.forEach(invoice => {
        const date = invoice.createdAt.toDate();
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


export default function ClientReportsPage() {
    const [allInvoices, setAllInvoices] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [user, setUser] = useState<User | null>(null);

     useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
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
            const q = query(collection(db, 'invoices'), where('clientId', '==', currentUser.uid));
            const querySnapshot = await getDocs(q);
            const userInvoices: Invoice[] = [];
            querySnapshot.forEach((doc) => {
                userInvoices.push({ id: doc.id, ...doc.data() } as Invoice);
            });
            setAllInvoices(userInvoices);
        } catch (error) {
            console.error("Error fetching invoices for reports:", error);
        } finally {
            setLoading(false);
        }
    };
    
    const yearlyData = useMemo(() => generateMonthlyData(allInvoices, selectedYear), [allInvoices, selectedYear]);
    
    const yearStats = useMemo(() => {
        const filteredInvoices = allInvoices.filter(inv => inv.createdAt.toDate().getFullYear() === selectedYear);
        const totalSpent = filteredInvoices.reduce((sum, inv) => sum + inv.amount, 0);
        const uniqueFreelancers = new Set(filteredInvoices.map(inv => inv.freelancerId));
        const avgPayment = uniqueFreelancers.size > 0 ? totalSpent / uniqueFreelancers.size : 0;
        return {
            totalSpent,
            freelancerCount: uniqueFreelancers.size,
            avgPayment
        }
    }, [allInvoices, selectedYear]);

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
                <h1 className="text-3xl font-bold">Reportes de Gastos</h1>
                <p className="text-muted-foreground">Analiza tus gastos en proyectos.</p>
            </div>
            <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Seleccionar año" />
                </SelectTrigger>
                <SelectContent>
                    {availableYears.map(year => (
                         <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        
         <div className="grid gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Gasto Total ({selectedYear})</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${yearStats.totalSpent.toLocaleString()}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Freelancers Contratados</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{yearStats.freelancerCount}</div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pago Promedio / Freelancer</CardTitle>
                    <Receipt className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${yearStats.avgPayment.toLocaleString(undefined, {maximumFractionDigits: 2})}</div>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Reporte de Gastos Mensuales</CardTitle>
                <CardDescription>Un resumen de tus gastos mensuales para el año seleccionado.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={yearlyData}>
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
                                                <span className="text-[0.70rem] uppercase text-muted-foreground">Total Gastado</span>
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

