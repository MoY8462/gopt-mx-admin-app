<template>
    
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" @click.self="closeModal">
        <div 
            ref="formContainer"
            class="bg-white rounded-lg shadow-lg w-full mx-4 transition-all duration-300 max-h-[90vh] flex flex-col"
            style="max-width: 28rem;"
            :style="{ minHeight: formHeight }">
            
            <div v-if="isLoading" class="flex items-center justify-center py-12" :style="{ minHeight: formHeight }">
                <Spinner text="Creando usuario..." />
            </div>
            
            <div v-else class="flex flex-col max-h-[90vh]">
                <header class="flex items-center justify-between p-6 border-b flex-shrink-0">
                <h1 class="text-xl font-semibold">Creación de usuario</h1>
                <button @click="closeModal" class="text-red-500 hover:text-red-700 transition">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </header>
            
            <!-- Contenedor con scroll -->
            <div class="overflow-y-auto flex-1 px-6 py-4">
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico <span class="text-red-500">*</span></label>
                    <input 
                        v-model="email" 
                        type="email" 
                        placeholder="usuario@ejemplo.com"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Confirmar Correo <span class="text-red-500">*</span></label>
                    <input 
                        v-model="emailConfirm" 
                        type="email" 
                        placeholder="usuario@ejemplo.com"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Contraseña <span class="text-red-500">*</span></label>
                    <input 
                        v-model="password" 
                        type="password" 
                        placeholder="••••••••"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Confirmar Contraseña <span class="text-red-500">*</span></label>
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
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nombre <span class="text-red-500">*</span></label>
                        <input 
                            v-model="nombre" 
                            type="text" 
                            placeholder="Juan"
                            @input="validateTextOnly($event, 'nombre')"
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Apellido Paterno <span class="text-red-500">*</span></label>
                        <input 
                            v-model="apellidoPaterno" 
                            type="text" 
                            placeholder="Pérez"
                            @input="validateTextOnly($event, 'apellidoPaterno')"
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
                        @input="validateTextOnly($event, 'apellidoMaterno')"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Edad <span class="text-red-500">*</span></label>
                        <input 
                            v-model.number="edad" 
                            type="number" 
                            min="1"
                            max="120"
                            placeholder="30"
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none hide-number-arrows"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Sexo <span class="text-red-500">*</span></label>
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
            </div>
            </div>
            
            <!-- Footer con botones (fuera del scroll) -->
            <div class="p-6 border-t flex-shrink-0">
                <div class="flex gap-3">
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
const emit = defineEmits(['close', 'success', 'error']);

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

// Validar que solo se ingresen letras (y espacios, acentos, ñ)
const validateTextOnly = (event, field) => {
    const value = event.target.value;
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/;
    
    if (!regex.test(value)) {
        // Remover caracteres no permitidos
        event.target.value = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
        
        // Actualizar el modelo
        if (field === 'nombre') nombre.value = event.target.value;
        if (field === 'apellidoPaterno') apellidoPaterno.value = event.target.value;
        if (field === 'apellidoMaterno') apellidoMaterno.value = event.target.value;
    }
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
    console.error('Error al crear usuario:', error);
    
    // Mensajes de error más específicos
    let errorMsg = '';
    
    switch (error.code) {
        case 'auth/email-already-in-use':
            errorMsg = 'Este correo electrónico ya ha sido registrado previamente. Por favor, utiliza otro correo.';
            break;
        case 'auth/invalid-email':
            errorMsg = 'El formato del correo electrónico no es válido.';
            break;
        case 'auth/weak-password':
            errorMsg = 'La contraseña es muy débil. Debe tener al menos 6 caracteres.';
            break;
        case 'auth/operation-not-allowed':
            errorMsg = 'El registro de usuarios está deshabilitado temporalmente.';
            break;
        case 'auth/network-request-failed':
            errorMsg = 'Error de conexión. Verifica tu conexión a internet.';
            break;
        default:
            // Error genérico para cualquier otro caso
            errorMsg = 'Ocurrió un error al crear el usuario. Por favor, intenta nuevamente.';
    }
    
    // Cerrar el modal y mostrar toast con el error
    isLoading.value = false;
    closeModal();
    emit('error', errorMsg);
  }
};

const validateInputs = () => {
    // Validar campos vacíos
    if (!email.value.trim()) {
        errorMessage.value = 'El correo electrónico es obligatorio.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!emailConfirm.value.trim()) {
        errorMessage.value = 'Debes confirmar el correo electrónico.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!password.value.trim()) {
        errorMessage.value = 'La contraseña es obligatoria.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!passwordConfirm.value.trim()) {
        errorMessage.value = 'Debes confirmar la contraseña.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!nombre.value.trim()) {
        errorMessage.value = 'El nombre es obligatorio.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!apellidoPaterno.value.trim()) {
        errorMessage.value = 'El apellido paterno es obligatorio.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!edad.value) {
        errorMessage.value = 'La edad es obligatoria.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!sexo.value) {
        errorMessage.value = 'Debes seleccionar un sexo.';
        errorSuccess.value = true;
        return false;
    }
    
    // Validar emails
    if (email.value !== emailConfirm.value) {
        errorMessage.value = 'Los correos electrónicos no coinciden.';
        errorSuccess.value = true;
        return false;
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        errorMessage.value = 'El formato del correo electrónico no es válido.';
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
    
    // Validar que nombres solo contengan letras
    const textRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!textRegex.test(nombre.value)) {
        errorMessage.value = 'El nombre solo debe contener letras.';
        errorSuccess.value = true;
        return false;
    }
    
    if (!textRegex.test(apellidoPaterno.value)) {
        errorMessage.value = 'El apellido paterno solo debe contener letras.';
        errorSuccess.value = true;
        return false;
    }
    
    if (apellidoMaterno.value && !textRegex.test(apellidoMaterno.value)) {
        errorMessage.value = 'El apellido materno solo debe contener letras.';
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

<style scoped>
/* Ocultar flechas del input tipo number */
.hide-number-arrows::-webkit-outer-spin-button,
.hide-number-arrows::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
}

.hide-number-arrows[type=number] {
    -moz-appearance: textfield;
}
</style>