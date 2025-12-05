// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBamkzWVmbHfZ28aTORl1-W-zVBtbyGbFw",
  authDomain: "goptmexicana.firebaseapp.com",
  projectId: "goptmexicana",
  storageBucket: "goptmexicana.firebasestorage.app",
  messagingSenderId: "420801987640",
  appId: "1:420801987640:web:8982039860298c619892cd",
  measurementId: "G-LJDD44GN0V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and export
export const auth = getAuth(app);

export const loginWithEmail = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

export const registerWithEmail = async (email, password) => {
    return await createUserWithEmailAndPassword(auth, email, password);
}

export const logout = async () => {
  return await signOut(auth);
};

export { onAuthStateChanged };

export default app;