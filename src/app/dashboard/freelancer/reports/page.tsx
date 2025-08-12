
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
import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Loader2 } from "lucide-react";

interface Invoice {
    id: string;
    amount: number;
    status: 'pagada' | 'pendiente';
    paidAt: Timestamp; 
}

const generateMonthlyData = (invoices: Invoice[], year: number) => {
    const monthlyData = Array.from({ length: 12 }, (_, i) => ({
        name: new Date(year, i).toLocaleString('es-ES', { month: 'short' }),
        total: 0,
    }));

    invoices.forEach(invoice => {
        if (invoice.status === 'pagada' && invoice.paidAt) {
            const date = invoice.paidAt.toDate();
            if (date.getFullYear() === year) {
                const monthIndex = date.getMonth();
                monthlyData[monthIndex].total += invoice.amount;
            }
        }
    });
    
    // Capitalize first letter of month name
    monthlyData.forEach(d => d.name = d.name.charAt(0).toUpperCase() + d.name.slice(1));

    return monthlyData;
};


export default function FreelancerReportsPage() {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
            if (user) {
                setLoading(true);
                try {
                    const q = query(collection(db, 'invoices'), where('freelancerId', '==', user.uid), where('status', '==', 'pagada'));
                    const querySnapshot = await getDocs(q);
                    const userInvoices: Invoice[] = [];
                    querySnapshot.forEach((doc) => {
                        userInvoices.push({ id: doc.id, ...doc.data() } as Invoice);
                    });
                    setData(generateMonthlyData(userInvoices, selectedYear));
                } catch (error) {
                    console.error("Error fetching invoices for reports:", error);
                } finally {
                    setLoading(false);
                }
            }
        });
        return () => unsubscribe();
    }, [selectedYear]);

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
                <h1 className="text-3xl font-bold">Reportes</h1>
                <p className="text-muted-foreground">Analiza tus ingresos y rendimiento.</p>
            </div>
            <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Seleccionar año" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
            </Select>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Reporte de Ingresos Anuales</CardTitle>
                <CardDescription>Un resumen de tus ganancias mensuales para el año seleccionado.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data}>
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
