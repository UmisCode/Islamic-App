// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCNsXcCw4j6KCXeVC-DJgWJWQaIV81y9mM",
  authDomain: "allah-tala-se-jurne-ka-safar.firebaseapp.com",
  projectId: "allah-tala-se-jurne-ka-safar",
  storageBucket: "allah-tala-se-jurne-ka-safar.firebasestorage.app",
  messagingSenderId: "340233360692",
  appId: "1:340233360692:web:8d9b07d4a134b29b598161",
  measurementId: "G-4WT4B88LQE"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

export default app;