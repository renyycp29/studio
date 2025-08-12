
'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, query, where, getDocs, orderBy, writeBatch, doc, Timestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Bell, CheckCheck, Loader2 } from 'lucide-react';
import { Separator } from '../ui/separator';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface Notification {
  id: string;
  title: string;
  description: string;
  read: boolean;
  createdAt: Timestamp;
}

export function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const hasUnread = notifications.some(n => !n.read);

  const fetchNotifications = async (currentUser: User) => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'notifications'), 
        where('userId', '==', currentUser.uid),
      );
      const querySnapshot = await getDocs(q);
      const userNotifications: Notification[] = [];
      querySnapshot.forEach((doc) => {
        userNotifications.push({ id: doc.id, ...doc.data() } as Notification);
      });
      
      // Sort notifications by date on the client side
      userNotifications.sort((a, b) => b.createdAt.toDate().getTime() - a.createdAt.toDate().getTime());

      setNotifications(userNotifications);
    } catch (error) {
      console.error("Error fetching notifications:", error);
      toast({ title: "Error", description: "No se pudieron cargar las notificaciones.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        fetchNotifications(currentUser);
      } else {
        setUser(null);
        setNotifications([]);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [toast]);

  const handleMarkAllAsRead = async () => {
    if (!user) return;
    const unreadNotifications = notifications.filter(n => !n.read);
    if (unreadNotifications.length === 0) return;

    const batch = writeBatch(db);
    unreadNotifications.forEach(notification => {
      const notifRef = doc(db, 'notifications', notification.id);
      batch.update(notifRef, { read: true });
    });

    try {
      await batch.commit();
      setNotifications(notifications.map(n => ({ ...n, read: true })));
      toast({ title: "Notificaciones actualizadas", description: "Todas las notificaciones han sido marcadas como leídas." });
    } catch (error) {
      console.error("Error marking notifications as read:", error);
      toast({ title: "Error", description: "No se pudieron marcar las notificaciones como leídas.", variant: "destructive" });
    }
  };
  
  const handleViewAll = () => {
      const role = pathname.includes('/client/') ? 'client' : 'freelancer';
      router.push(`/dashboard/${role}/notifications`);
  }


  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="text-muted-foreground relative">
          <Bell className="h-5 w-5" />
          {hasUnread && (
            <span className="absolute top-1 right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between p-4">
          <h3 className="font-semibold">Notificaciones</h3>
          {notifications.length > 0 && (
            <Button variant="ghost" size="sm" className="text-xs" onClick={handleMarkAllAsRead} disabled={!hasUnread}>
                <CheckCheck className="mr-1 h-3 w-3" />
                Marcar todo como leído
            </Button>
          )}
        </div>
        <Separator />
        <div className="max-h-80 overflow-y-auto">
          {loading ? (
             <div className="flex justify-center items-center p-8">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
             </div>
          ) : notifications.length > 0 ? (
            notifications.slice(0,4).map(notification => (
              <div key={notification.id} className={`p-4 border-b hover:bg-muted/50 ${!notification.read ? 'bg-primary/5' : ''}`}>
                <div className="flex justify-between items-start">
                    <p className="font-semibold text-sm">{notification.title}</p>
                    {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-1.5 ml-2 shrink-0"></div>}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{notification.description}</p>
                <p className="text-xs text-muted-foreground/80 mt-2">{formatDistanceToNow(notification.createdAt.toDate(), { addSuffix: true, locale: es })}</p>
              </div>
            ))
          ) : (
             <div className="text-center p-8 text-sm text-muted-foreground">
                No tienes notificaciones.
             </div>
          )}
        </div>
         {notifications.length > 0 && (
            <>
                <Separator />
                <div className="p-2">
                    <Button variant="link" className="w-full" onClick={handleViewAll}>
                        Ver todas las notificaciones
                    </Button>
                </div>
            </>
        )}
      </PopoverContent>
    </Popover>
  );
}
