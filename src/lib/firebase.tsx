
// Import the functions you need from the SDKs you need
'use client';
import { initializeApp, getApp, getApps, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";
import { createContext, useContext } from "react";

const firebaseConfig = {
  "projectId": "easywork-lhezv",
  "appId": "1:758149712907:web:468bd259ad7165278b4b0e",
  "storageBucket": "easywork-lhezv.firebasestorage.app",
  "apiKey": "AIzaSyCFen_hRwn76BAqhwMq1mFtEqlPiCwDmzk",
  "authDomain": "easywork-lhezv.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "758149712907"
};

// Initialize Firebase for client-side
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

type FirebaseContextType = {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
} | null;

const FirebaseContext = createContext<FirebaseContextType>(null);

export const FirebaseProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <FirebaseContext.Provider value={{ app, auth, db }}>
      {children}
    </FirebaseContext.Provider>
  );
}

export const useFirebase = () => {
    const context = useContext(FirebaseContext);
    if (!context) {
        throw new Error('useFirebase must be used within a FirebaseProvider');
    }
    return context;
}


export { app, auth, db };
