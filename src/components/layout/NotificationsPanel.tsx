
'use client';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Bell, CheckCheck } from 'lucide-react';
import { Separator } from '../ui/separator';

const mockNotifications = [
  { id: 1, title: 'Nueva propuesta recibida', description: 'El freelancer Juan Pérez ha enviado una propuesta para tu proyecto "Diseño de logo".', read: false },
  { id: 2, title: 'Proyecto actualizado', description: 'Se han añadido nuevos archivos al proyecto "Desarrollo de App Móvil".', read: false },
  { id: 3, title: 'Mensaje nuevo', description: 'Has recibido un nuevo mensaje de Ana Gómez.', read: false },
  { id: 4, title: 'Recordatorio de pago', description: 'El pago del hito 2 para el proyecto "Redacción de Contenidos" vence mañana.', read: true },
  { id: 5, title: 'Contrato finalizado', description: 'El proyecto "Consultoría SEO" ha sido marcado como completado.', read: true },
];

export function NotificationsPanel() {
  const hasUnread = mockNotifications.some(n => !n.read);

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
          <Button variant="ghost" size="sm" className="text-xs">
            <CheckCheck className="mr-1 h-3 w-3" />
            Marcar todo como leído
          </Button>
        </div>
        <Separator />
        <div className="max-h-96 overflow-y-auto">
          {mockNotifications.map(notification => (
            <div key={notification.id} className="p-4 border-b hover:bg-muted/50">
              <p className="font-semibold text-sm">{notification.title}</p>
              <p className="text-xs text-muted-foreground">{notification.description}</p>
            </div>
          ))}
        </div>
         <Separator />
         <div className="p-2 text-center">
            <Button variant="link" size="sm" className="text-xs">Ver todas las notificaciones</Button>
         </div>
      </PopoverContent>
    </Popover>
  );
}
