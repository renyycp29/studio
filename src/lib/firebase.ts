// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "easywork-lhezv",
  "appId": "1:758149712907:web:468bd259ad7165278b4b0e",
  "storageBucket": "easywork-lhezv.firebasestorage.app",
  "apiKey": "AIzaSyCFen_hRwn76BAqhwMq1mFtEqlPiCwDmzk",
  "authDomain": "easywork-lhezv.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "758149712907"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
