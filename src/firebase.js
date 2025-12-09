// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, getAuth } from 'firebase/auth';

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
  // Guardar el usuario actual (admin)
  const currentUser = auth.currentUser;
  
  try {
    // Crear una segunda instancia de Firebase para crear el usuario sin afectar la sesión
    const secondaryApp = initializeApp(firebaseConfig, "Secondary");
    const secondaryAuth = getAuth(secondaryApp);
    
    // Crear el nuevo usuario en la instancia secundaria
    await createUserWithEmailAndPassword(secondaryAuth, email, password);
    
    // Cerrar sesión en la instancia secundaria
    await signOut(secondaryAuth);
    
    // Eliminar la app secundaria
    //await secondaryApp.delete();
    
    // La sesión del admin principal permanece intacta
    return { success: true, message: 'Usuario creado exitosamente' };
  } catch (error) {
    console.error('Error al crear usuario:', error);
    throw error;
  }
}

export const logout = async () => {
  return await signOut(auth);
};

export { onAuthStateChanged };

export default app;