// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA0JeduWuThr62XTJnDXdez5qZY8u2LzmA",
  authDomain: "marketing-ai-6756e.firebaseapp.com",
  projectId: "marketing-ai-6756e",
  storageBucket: "marketing-ai-6756e.appspot.com",
  messagingSenderId: "356942707844",
  appId: "1:356942707844:web:aa60acc0f5b391844596d1",
  measurementId: "G-3DT4WR0T3Y"
};

// Prvo inicijalizujte app
const app = initializeApp(firebaseConfig);

// Zatim inicijalizujte servise
const auth = getAuth(app);
const db = getFirestore(app);

// Eksportujte
export { auth, db };