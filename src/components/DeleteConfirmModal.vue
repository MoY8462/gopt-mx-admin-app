<template>
    <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click.self="closeModal">
        <div class="bg-white rounded-lg shadow-lg p-6 max-w-md w-full mx-4">
            <div v-if="isDeleting" class="flex items-center justify-center py-8">
                <Spinner text="Eliminando usuario..." />
            </div>
            
            <div v-else>
                <header class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                            </svg>
                        </div>
                        <h2 class="text-xl font-semibold text-gray-800">Confirmar Eliminación</h2>
                    </div>
                    <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </header>

                <div class="my-6">
                    <p class="text-gray-700 mb-2">
                        ¿Estás seguro de que deseas eliminar al usuario?
                    </p>
                    <div class="bg-red-50 border border-red-200 rounded-lg p-3 mt-3">
                        <p class="text-sm text-gray-800">
                            <span class="font-semibold">Email:</span> {{ userEmail }}
                        </p>
                        <p v-if="userName" class="text-sm text-gray-800 mt-1">
                            <span class="font-semibold">Nombre:</span> {{ userName }}
                        </p>
                    </div>
                    <p class="text-sm text-red-600 mt-3 font-medium">
                        ⚠️ Esta acción no se puede deshacer.
                    </p>
                </div>

                <div class="flex gap-3">
                    <button 
                        @click="confirmDelete"
                        class="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition">
                        Eliminar Usuario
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
import Spinner from '@/components/Spinner.vue';

const props = defineProps({
    userEmail: {
        type: String,
        required: true
    },
    userName: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['close', 'confirm']);
const isDeleting = ref(false);

const closeModal = () => {
    if (!isDeleting.value) {
        emit('close');
    }
};

const confirmDelete = () => {
    isDeleting.value = true;
    emit('confirm');
};
</script>
