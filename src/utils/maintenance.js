import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { initializeApp, getApps, getApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
};

const app = firebaseConfig.apiKey && firebaseConfig.projectId
  ? (getApps().length ? getApp() : initializeApp(firebaseConfig))
  : null;
const db = app ? getFirestore(app) : null;

export async function isMaintenanceModeActive() {
  try {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID;
    if (!projectId) return false;
    // Usar la API REST de Firestore con 'no-store' para forzar que siempre lea en tiempo real
    // y evitar el caché del servidor de Next.js
    const response = await fetch(
      `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/config/site`,
      { cache: 'no-store' }
    );
    
    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    
    // En Firestore REST, los booleanos vienen como { booleanValue: true/false }
    if (data.fields && data.fields.maintenanceMode) {
      return data.fields.maintenanceMode.booleanValue === true;
    }
    
    return false;
  } catch (e) {
    // Si falla la red, no bloqueamos la tienda
    console.error("Error fetching maintenance mode:", e);
    return false;
  }
}
