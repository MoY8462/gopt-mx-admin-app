<template>
    
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click.self="closeModal">
        <div 
            ref="formContainer"
            class="bg-white rounded-lg shadow-lg p-6 max-w-md w-full mx-4 transition-all duration-300"
            :style="{ minHeight: formHeight }">
            
            <div v-if="isLoading" class="flex items-center justify-center" :style="{ minHeight: formHeight }">
                <Spinner text="Creando usuario..." />
            </div>
            
            <div v-else>
                <header class="flex items-center justify-between mb-4 border-b pb-3">
                <h1 class="text-xl font-semibold">Creación de usuario</h1>
                <button @click="closeModal" class="text-red-500 hover:text-red-700 transition">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </header>
            
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico</label>
                    <input 
                        v-model="email" 
                        type="email" 
                        placeholder="usuario@ejemplo.com"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Confirmar Correo</label>
                    <input 
                        v-model="emailConfirm" 
                        type="email" 
                        placeholder="usuario@ejemplo.com"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Contraseña</label>
                    <input 
                        v-model="password" 
                        type="password" 
                        placeholder="••••••••"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Confirmar Contraseña</label>
                    <input 
                        v-model="passwordConfirm" 
                        type="password" 
                        placeholder="••••••••"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                
                <!-- Divisor -->
                <div class="relative my-4">
                    <div class="absolute inset-0 flex items-center">
                        <div class="w-full border-t border-gray-300"></div>
                    </div>
                    <div class="relative flex justify-center text-xs">
                        <span class="px-2 bg-white text-gray-500 font-medium">Información Personal</span>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                        <input 
                            v-model="nombre" 
                            type="text" 
                            placeholder="Juan"
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Apellido Paterno</label>
                        <input 
                            v-model="apellidoPaterno" 
                            type="text" 
                            placeholder="Pérez"
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                        />
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Apellido Materno</label>
                    <input 
                        v-model="apellidoMaterno" 
                        type="text" 
                        placeholder="López"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Edad</label>
                        <input 
                            v-model.number="edad" 
                            type="number" 
                            min="1"
                            max="120"
                            placeholder="30"
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Sexo</label>
                        <select 
                            v-model="sexo"
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none">
                            <option value="" disabled>Seleccionar</option>
                            <option value="Masculino">Masculino</option>
                            <option value="Femenino">Femenino</option>
                        </select>
                    </div>
                </div>
                <div>
                    <p class="text-sm text-red-500 bg-red-50 p-2 rounded-lg border border-red-500" v-if="errorSuccess">
                        {{ errorMessage }}
                    </p>
                </div>
                <div class="flex gap-3 pt-4">
                    <button 
                        @click="validateInputs"
                        class="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold py-2 px-4 rounded-lg transition">
                        Crear Usuario
                    </button>
                    <button 
                        @click="closeModal"
                        class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg transition">
                        Cancelar
                    </button>
                </div>
            </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { registerWithEmail } from '@/firebase'; 
import userService from '@/services/userService';
import Spinner from '@/components/Spinner.vue';

const email = ref('');
const emailConfirm = ref('');
const password = ref('');
const passwordConfirm = ref('');
const nombre = ref('');
const apellidoPaterno = ref('');
const apellidoMaterno = ref('');
const edad = ref('');
const sexo = ref('');
const errorMessage = ref('');
const errorSuccess = ref(false);
const isLoading = ref(false);
const formContainer = ref(null);
const formHeight = ref('auto');

// Definir emit para comunicarse con el padre
const emit = defineEmits(['close', 'success']);

// Capturar la altura del formulario al montar el componente
onMounted(async () => {
    await nextTick();
    if (formContainer.value) {
        formHeight.value = `${formContainer.value.offsetHeight}px`;
    }
});

const closeModal = () => {
    emit('close'); // Emitir evento al padre
};

const handleRegister = async () => {
  try {
    isLoading.value = true;
    
    // 1. Crear usuario en Firebase Authentication
    await registerWithEmail(email.value, password.value);
    
    // 2. Guardar información adicional en la base de datos
    const userData = {
      nombre: nombre.value,
      apellidoPaterno: apellidoPaterno.value,
      apellidoMaterno: apellidoMaterno.value,
      edad: edad.value,
      sexo: sexo.value,
      email: email.value
    };
    
    const response = await userService.createUser(userData);
    
    if (!response.success) {
      throw new Error(response.error?.mensaje || 'Error al guardar la información del usuario');
    }
    
    errorMessage.value = '';
    errorSuccess.value = false;
    
    // Limpiar campos
    email.value = '';
    emailConfirm.value = '';
    password.value = '';
    passwordConfirm.value = '';
    nombre.value = '';
    apellidoPaterno.value = '';
    apellidoMaterno.value = '';
    edad.value = '';
    sexo.value = '';
    
    // Emitir evento de éxito
    emit('success');

    // Cerrar el modal
    closeModal();
    isLoading.value = false;
  } catch (error) {
    // Mensajes de error más específicos
    switch (error.code) {
        case 'auth/email-already-in-use':
            errorMessage.value = 'Este correo electrónico ya está registrado.';
            break;
        case 'auth/invalid-email':
            errorMessage.value = 'El correo electrónico no es válido.';
            break;
        case 'auth/weak-password':
            errorMessage.value = 'La contraseña es muy débil. Debe tener al menos 6 caracteres.';
            break;
        default:
            errorMessage.value = error.message || 'Error al registrar usuario';
    }
    errorSuccess.value = true;
    isLoading.value = false;
  }
};

const validateInputs = () => {
    // Validar emails
    if (email.value !== emailConfirm.value) {
        errorMessage.value = 'Los correos electrónicos no coinciden.';
        errorSuccess.value = true;
        return false;
    }
    
    // Validar contraseñas
    if (password.value !== passwordConfirm.value) {
        errorMessage.value = 'Las contraseñas no coinciden.';
        errorSuccess.value = true;
        return false;
    }
    
    // Validar longitud de contraseña
    if (password.value.length < 6) {
        errorMessage.value = 'La contraseña debe tener al menos 6 caracteres.';
        errorSuccess.value = true;
        return false;
    }
    
    // Validar campos requeridos
    if (!email.value || !nombre.value || !apellidoPaterno.value || !edad.value || !sexo.value) {
        errorMessage.value = 'Por favor, completa todos los campos obligatorios.';
        errorSuccess.value = true;
        return false;
    }
    
    // Validar edad
    if (edad.value < 1 || edad.value > 120) {
        errorMessage.value = 'La edad debe estar entre 1 y 120 años.';
        errorSuccess.value = true;
        return false;
    }
    
    errorMessage.value = '';
    errorSuccess.value = false;

    handleRegister();
    return true;
};
</script>