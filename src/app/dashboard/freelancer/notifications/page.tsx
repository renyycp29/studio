
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, Timestamp, orderBy } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Bell } from "lucide-react";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Notification {
  id: string;
  title: string;
  description: string;
  read: boolean;
  createdAt: Timestamp;
}

export default function FreelancerNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        try {
          const q = query(
            collection(db, 'notifications'), 
            where('userId', '==', user.uid)
          );
          const querySnapshot = await getDocs(q);
          const userNotifications: Notification[] = [];
          querySnapshot.forEach((doc) => {
            userNotifications.push({ id: doc.id, ...doc.data() } as Notification);
          });
          userNotifications.sort((a, b) => b.createdAt.toDate().getTime() - a.createdAt.toDate().getTime());
          setNotifications(userNotifications);
        } catch (error) {
          console.error("Error fetching notifications:", error);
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
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold">Notificaciones</h1>
            <p className="text-muted-foreground">Tu historial completo de notificaciones.</p>
        </div>
      </div>
      
      <Card>
        <CardContent className="p-0">
          {notifications.length > 0 ? (
            <div className="divide-y">
              {notifications.map(notification => (
                <div key={notification.id} className={`p-6 ${!notification.read ? 'bg-primary/5' : ''}`}>
                    <div className="flex items-start gap-4">
                       <div className="bg-primary/10 p-2 rounded-full mt-1">
                         <Bell className="h-5 w-5 text-primary"/>
                       </div>
                       <div className="flex-1">
                         <div className="flex justify-between items-center">
                            <h3 className="font-semibold">{notification.title}</h3>
                            <p className="text-xs text-muted-foreground">{format(notification.createdAt.toDate(), 'dd MMM yyyy, HH:mm', { locale: es })}</p>
                         </div>
                         <p className="text-sm text-muted-foreground mt-1">{notification.description}</p>
                       </div>
                    </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="h-48 flex flex-col justify-center items-center text-center">
                <Bell className="h-12 w-12 text-muted-foreground/50" />
                <h3 className="text-xl font-semibold mt-4">Todo está al día</h3>
                <p className="text-muted-foreground mt-1">No tienes notificaciones por ahora.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
