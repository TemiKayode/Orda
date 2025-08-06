'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'orda-7sw2f',
  appId: '1:178635613164:web:df3716f515006f703716c9',
  storageBucket: 'orda-7sw2f.firebasestorage.app',
  apiKey: 'AIzaSyBwG3NJAOGF6-gRrOpwKAcR5uWJOAsZfvc',
  authDomain: 'orda-7sw2f.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '178635613164',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
