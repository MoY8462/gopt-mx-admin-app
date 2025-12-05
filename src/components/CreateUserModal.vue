<template>
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click.self="closeModal">
        <div class="bg-white rounded-lg shadow-lg p-6 max-w-md w-full mx-4">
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
                <div>
                    <p class="text-sm text-red-500 bg-red-50 p-2 rounded-lg border border-red-500" v-if="errorMessage">
                        La contraseña debe tener al menos 6 caracteres.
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
</template>

<script setup>
import { ref } from 'vue';
import { registerWithEmail } from '@/firebase'; 

const email = ref('');
const emailConfirm = ref('');
const password = ref('');
const passwordConfirm = ref('');
const errorMessage = ref('');
const errorSuccess = ref(false);

// Definir emit para comunicarse con el padre
const emit = defineEmits(['close']);

const closeModal = () => {
    emit('close'); // Emitir evento al padre
};

const handleRegister = async () => {
  try {
    await registerWithEmail(email.value, password.value);
  } catch (error) {
    console.error(error.message);
    errorMessage.value = 'Error al registrar: ' + error.message;
    errorSuccess.value = true;
  }
};

const validateInputs = () => {
    if (email.value !== emailConfirm.value || password.value !== passwordConfirm.value  || password.value.length < 6 || email.value.length === 0) {
        errorMessage.value = 'Por favor, verifica que los correos y contraseñas coincidan y que la contraseña tenga al menos 6 caracteres.';
        errorSuccess.value = true;
        return false;
    }
    errorMessage.value = '';
    errorSuccess.value = false;

    handleRegister();
    return true;
};
</script>