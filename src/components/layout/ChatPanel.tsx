
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import type { User } from 'firebase/auth';

export function ChatPanel() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [hasUnread, setHasUnread] = useState(false);

  useEffect(() => {
    const authUnsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => authUnsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
        setHasUnread(false);
        return;
    };

    const q = query(
        collection(db, 'conversations'), 
        where('members', 'array-contains', user.uid)
    );

    const snapshotUnsubscribe = onSnapshot(q, (querySnapshot) => {
        // Here you could implement logic to check for unread messages
        // For now, we'll just use a placeholder logic.
        // For a real implementation, you'd need a field like `unreadCount` in your conversation document.
        const unread = querySnapshot.docs.some(doc => {
            const data = doc.data();
            return data.lastMessageReadBy && !data.lastMessageReadBy[user.uid];
        });
        setHasUnread(unread);
    });

    return () => snapshotUnsubscribe();

  }, [user]);

  return (
    <Button 
        onClick={() => router.push('/dashboard/messages')} 
        variant="ghost" 
        size="icon" 
        className="text-muted-foreground relative"
    >
        <MessageSquare className="h-5 w-5" />
        {hasUnread && (
            <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
        )}
    </Button>
  );
}

    