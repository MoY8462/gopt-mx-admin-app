<template>
    <div class="relative min-h-screen bg-gradient-to-br from-primary/10 to-primary/5">
        <div class="container mx-auto px-4 py-8">
            <!-- Header con logout -->
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h1 class="text-4xl font-bold text-gray-800">Bienvenido</h1>
                    <p v-if="user" class="text-gray-600 mt-2">Usuario: <span class="font-semibold text-primary">{{ user.email }}</span></p>
                </div>
                <div class="flex justify-between gap-3 max-sm:absolute bottom-0 left-0 right-0 max-sm:p-4 max-sm:bg-white/90 max-sm:backdrop-blur-md">
                    <button
                        @click="showCreateUserModal = true"
                        class="bg-primary hover:bg-primary/90 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105">
                        Crear Usuario
                    </button>
                    <button 
                        @click="handleLogout"
                        class="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105">
                        Cerrar Sesión
                    </button>
                </div>

            </div>

            <!-- Lista de Usuarios -->
            <div class="bg-white rounded-xl shadow-lg p-6">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="text-2xl font-semibold text-gray-800">Usuarios Registrados</h2>
                    <button 
                        @click="loadUsers" 
                        :disabled="loadingUsers"
                        class="bg-primary/10 text-primary hover:bg-primary/20 font-semibold py-2 px-4 rounded-lg transition flex items-center gap-2">
                        <svg class="w-5 h-5" :class="{ 'animate-spin': loadingUsers }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                        </svg>
                        <span>{{ loadingUsers ? 'Cargando...' : 'Actualizar' }}</span>
                    </button>
                </div>

                <!-- Loading State -->
                <div v-if="loadingUsers" class="flex justify-center py-12">
                    <Spinner text="Cargando usuarios..." />
                </div>

                <!-- Empty State -->
                <div v-else-if="users.length === 0" class="text-center py-12">
                    <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                    <p class="text-gray-500 text-lg">No hay usuarios registrados</p>
                    <p class="text-gray-400 text-sm mt-2">Crea el primer usuario para comenzar</p>
                </div>

                <!-- Users List -->
                <div v-else class="space-y-3">
                    <div 
                        v-for="usuario in users" 
                        :key="usuario.id"
                        class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all group">
                        <div class="flex items-center gap-4 flex-1">
                            <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                            </div>
                            <div class="flex-1 min-w-0">
                                <p class="font-semibold text-gray-800 truncate">
                                    {{ usuario.nombre }} {{ usuario.apellidoPaterno }}
                                </p>
                                <p class="text-sm text-gray-500 truncate">{{ usuario.email }}</p>
                                <div class="flex flex-wrap gap-2 mt-1">
                                    <span v-if="usuario.edad" class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                        {{ usuario.edad }} años
                                    </span>
                                </div>
                            </div>
                        </div>
                        <button 
                            @click="openDeleteModal(usuario)"
                            class="p-2 text-red-500 hover:bg-red-50 rounded-lg transition ml-2"
                            title="Eliminar usuario">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Total Count -->
                <div v-if="users.length > 0" class="mt-6 pt-4 border-t border-gray-200">
                    <p class="text-sm text-gray-600 text-center">
                        Total de usuarios: <span class="font-semibold text-primary">{{ users.length }}</span>
                    </p>
                </div>
            </div>

        </div>
        <Toast 
            v-if="showToast"
            :message="toastMessage" 
            :error="toastError" 
            @click="showToast = false"
        />
        <CreateUserModal 
            v-if="showCreateUserModal" 
            @close="showCreateUserModal = false"
            @success="handleUserCreated"
            @error="handleUserError"
        />
        <DeleteConfirmModal 
            v-if="showDeleteModal"
            :userEmail="userToDelete?.email"
            :userName="userToDelete ? `${userToDelete.nombre} ${userToDelete.apellidoPaterno}` : ''"
            @close="showDeleteModal = false"
            @confirm="handleDeleteUser"
        />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { auth, logout, onAuthStateChanged } from '@/firebase';
import CreateUserModal from '@/components/CreateUserModal.vue';
import DeleteConfirmModal from '@/components/DeleteConfirmModal.vue';
import Toast from '@/components/Toast.vue';
import Spinner from '@/components/Spinner.vue';
import userService from '@/services/userService';

const router = useRouter();
const user = ref(null);
const showCreateUserModal = ref(false);
const showDeleteModal = ref(false);
const showToast = ref(false);
const toastMessage = ref('Usuario creado exitosamente');
const toastError = ref(false);
const users = ref([]);
const loadingUsers = ref(false);
const userToDelete = ref(null);

onMounted(() => {
    onAuthStateChanged(auth, (currentUser) => {
        user.value = currentUser;
    });
    loadUsers();
});

const loadUsers = async () => {
    loadingUsers.value = true;
    const response = await userService.getAllUsers();
    
    if (response.success) {
        // Filtrar usuarios excluyendo los correos ocultos
        const hiddenEmails = ['etobon96@gmail.com', 'moy.sav21@gmail.com'];
        users.value = (response.data.usuarios || []).filter(
            usuario => !hiddenEmails.includes(usuario.email)
        );
    } else {
        displayToast('Error al cargar usuarios', true);
    }
    loadingUsers.value = false;
};

const handleLogout = async () => {
    try {
        await logout();
        router.push('/login');
    } catch (error) {
        console.error('Error al cerrar sesión:', error);
        alert('Error al cerrar sesión');
    }
};

const handleUserCreated = () => {
    displayToast('Usuario creado exitosamente');
    loadUsers(); // Recargar la lista de usuarios
};

const handleUserError = (errorMessage) => {
    displayToast(errorMessage, true);
};

const openDeleteModal = (usuario) => {
    userToDelete.value = usuario;
    showDeleteModal.value = true;
};

const handleDeleteUser = async () => {
    if (!userToDelete.value) return;
    
    const response = await userService.deleteUser(userToDelete.value.email);
    
    showDeleteModal.value = false;
    
    if (response.success) {
        displayToast('Usuario eliminado exitosamente');
        loadUsers(); // Recargar la lista
    } else {
        displayToast('Error al eliminar usuario', true);
    }
    
    userToDelete.value = null;
};

const displayToast = (message, isError = false) => {
    toastMessage.value = message;
    toastError.value = isError;
    showToast.value = true;
    setTimeout(() => {
        showToast.value = false;
    }, 3000);
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
};
</script>