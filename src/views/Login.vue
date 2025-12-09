<template>
  <div class="min-h-screen bg-gradient-to-br from-primary/20 via-primary/10 to-white flex items-center justify-center px-4">
    <div class="max-w-md w-full">
      <!-- Card de Login -->
      <div class="bg-white rounded-2xl shadow-2xl p-8">
        <!-- Logo o título -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
          <h2 class="text-3xl font-bold text-gray-800">Iniciar Sesión</h2>
          <p class="text-gray-500 mt-2">Ingresa tus credenciales para continuar</p>
        </div>

        <!-- Formulario -->
        <div class="space-y-6">
          <!-- Email Input -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path>
                </svg>
              </div>
              <input 
                v-model="email" 
                type="email" 
                id="email"
                placeholder="tu@email.com" 
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 outline-none"
              />
            </div>
          </div>

          <!-- Password Input -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
              Contraseña
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <input 
                v-model="password" 
                type="password" 
                id="password"
                placeholder="••••••••" 
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 outline-none"
              />
            </div>
          </div>

          <!-- Botón de Login -->
          <button 
            @click="handleLogin"
            class="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary/50">
            Ingresar
          </button>

          <!-- Divisor -->
          <div class="relative my-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">O</span>
            </div>
          </div>

          <!-- Link o info adicional -->
          <p class="text-center text-sm text-gray-600">
            ¿No tienes cuenta? 
            <a href="#" class="font-medium text-primary hover:text-primary/80 transition duration-200">
              Contacta al administrador
            </a>
          </p>
        </div>
      </div>

      <!-- Footer -->
      <p class="text-center text-gray-500 text-sm mt-8">
        © 2025 GOPT Mexicana. Todos los derechos reservados.
      </p>
    </div>
    
    <Toast 
      v-if="showToast"
      :message="toastMessage" 
      :error="toastError" 
      @click="showToast = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { loginWithEmail } from '@/firebase';
import Toast from '@/components/Toast.vue';

const email = ref('');
const password = ref('');
const router = useRouter();
const showToast = ref(false);
const toastMessage = ref('');
const toastError = ref(false);

const displayToast = (message, isError = false) => {
  toastMessage.value = message;
  toastError.value = isError;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 3000);
};

const handleLogin = async () => {
  try {
    // Validar que los campos no estén vacíos
    if (!email.value.trim() || !password.value.trim()) {
      displayToast('Por favor, completa todos los campos.', true);
      return;
    }
    
    // Validar que el email esté permitido
    const allowedEmails = ['etobon96@gmail.com', 'moy.sav21@gmail.com'];
    
    if (!allowedEmails.includes(email.value.toLowerCase().trim())) {
      displayToast('Acceso denegado. No tienes permisos para acceder a esta aplicación.', true);
      return;
    }
    
    await loginWithEmail(email.value, password.value);
    router.push('/'); 
  } catch (error) {
    console.error(error.message);
    
    // Mensajes de error específicos
    let errorMsg = 'Error al iniciar sesión';
    switch (error.code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        errorMsg = 'Credenciales incorrectas. Verifica tu email y contraseña.';
        break;
      case 'auth/invalid-email':
        errorMsg = 'El correo electrónico no es válido.';
        break;
      case 'auth/user-disabled':
        errorMsg = 'Esta cuenta ha sido deshabilitada.';
        break;
      case 'auth/too-many-requests':
        errorMsg = 'Demasiados intentos fallidos. Intenta más tarde.';
        break;
      default:
        errorMsg = error.message || 'Error al iniciar sesión';
    }
    
    displayToast(errorMsg, true);
  }
};

//const handleRegister = async () => {
//  try {
//    await createUserWithEmailAndPassword(auth, email.value, password.value);
//    alert('¡Usuario registrado!');
//    router.push('/'); 
//  } catch (error) {
//    console.error(error.message);
//    alert('Error al registrar: ' + error.message);
//  }
//};
</script>