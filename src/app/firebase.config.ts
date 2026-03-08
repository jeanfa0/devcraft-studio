// src/app/firebase.config.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB1zCynqHgp2Xeh68KiPWyhjTKGyy8zUFg",
  authDomain: "devcraft-studio.firebaseapp.com",
  projectId: "devcraft-studio",
  storageBucket: "devcraft-studio.firebasestorage.app",
  messagingSenderId: "290034938392",
  appId: "1:290034938392:web:81940a204017b8c6c9896d"
};

export const app  = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);