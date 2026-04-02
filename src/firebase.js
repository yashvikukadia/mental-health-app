// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, getDocs, doc, setDoc } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-5qPOb2kIyi88lwy9RJKz_MWmrUBQWxY",
  authDomain: "mental-health-app-c1086.firebaseapp.com",
  projectId: "mental-health-app-c1086",
  storageBucket: "mental-health-app-c1086.firebasestorage.app",
  messagingSenderId: "152454163815",
  appId: "1:152454163815:web:42f3723d2cd35dc46193c2",
  measurementId: "G-W4P8HWCJ3X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Simple setup for an anonymous user ID so the user's browser controls its own feed
// (ideal for demoing without full complex auth)
let userId = localStorage.getItem('demoUserId');
if (!userId) {
  userId = 'user_' + Math.random().toString(36).substring(2, 11);
  localStorage.setItem('demoUserId', userId);
}

export { app, db, userId, collection, addDoc, onSnapshot, query, orderBy, getDocs, doc, setDoc };
