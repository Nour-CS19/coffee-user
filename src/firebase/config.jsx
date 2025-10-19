// src/firebase/config.jsx
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBgQwHnwsDywktHwm_XeESsbQlrQfadRas",
  authDomain: "coffee-alarrab.firebaseapp.com",
  projectId: "coffee-alarrab",
  storageBucket: "coffee-alarrab.firebasestorage.app",
  messagingSenderId: "300698805423",
  appId: "1:300698805423:web:34a81e33d9236c172fe05a",
  measurementId: "G-PZZJBG1BMX"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// Default export for convenience
export default app;