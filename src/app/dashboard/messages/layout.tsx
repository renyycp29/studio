
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc } from 'firebase/firestore';
import ClientDashboardLayout from '../client/layout';
import FreelancerDashboardLayout from '../freelancer/layout';
import { Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

function DashboardHeader() {
    const router = useRouter();
    return (
        <div className="flex items-center gap-4 p-4 border-b">
            <Button variant="outline" size="icon" onClick={() => router.back()} className="flex-shrink-0">
                <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
                <h1 className="text-lg font-bold">Mensajes</h1>
                <p className="text-muted-foreground text-sm">Comunícate directamente con clientes y freelancers.</p>
            </div>
        </div>
    )
}


export default function MessagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUserRole(userDoc.data().role);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  const LayoutComponent = userRole === 'client' ? ClientDashboardLayout : FreelancerDashboardLayout;

  return (
    <LayoutComponent>
       <div className="flex flex-col h-full flex-1">
          <DashboardHeader />
          <div className="flex-1 overflow-hidden">
            {children}
          </div>
       </div>
    </LayoutComponent>
  );
}
