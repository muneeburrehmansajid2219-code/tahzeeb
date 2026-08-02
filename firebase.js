import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection } from 'firebase/firestore';

/**
 * ============================================================================
 * FIREBASE CONFIGURATION
 * ============================================================================
 * Replace the placeholder values below with your actual Firebase project keys.
 * You can find these keys in your Firebase Console:
 * 1. Go to https://console.firebase.google.com/
 * 2. Select your project -> Click Project Settings (Gear icon)
 * 3. Scroll down to "Your apps" -> Select Web App
 * 4. Copy the firebaseConfig object and paste your credentials below:
 */
const firebaseConfig = {
  apiKey: "AIzaSyBlBDgtFpmUgsO7_b_lL6oN8LqsW-yIzZo",
  authDomain: "tahzeeb-restaurant.firebaseapp.com",
  databaseURL: "https://tahzeeb-restaurant-default-rtdb.firebaseio.com",
  projectId: "tahzeeb-restaurant",
  storageBucket: "tahzeeb-restaurant.firebasestorage.app",
  messagingSenderId: "722738738836",
  appId: "1:722738738836:web:f1ba068c443ec74bfee681",
  measurementId: "G-PKBVNESXWR"
};

/**
 * Helper to check if user has replaced placeholder keys
 */
export const isFirebaseConfigured = () => {
  return (
    Boolean(firebaseConfig.apiKey) &&
    firebaseConfig.apiKey !== "YOUR_API_KEY_HERE" &&
    firebaseConfig.projectId !== "YOUR_PROJECT_ID_HERE"
  );
};

// Initialize Firebase App
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Initialize Firebase Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

// Firestore Collection References (admins, menu, orders, settings)
export const adminsCollection = collection(db, 'admins');
export const menuCollection = collection(db, 'menu');
export const ordersCollection = collection(db, 'orders');
export const settingsCollection = collection(db, 'settings');

export default app;
