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


        </div>
        <CreateUserModal 
            v-if="showCreateUserModal" 
            @close="showCreateUserModal = false" 
        />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { auth, logout, onAuthStateChanged } from '@/firebase';
import CreateUserModal from '@/components/CreateUserModal.vue';

const router = useRouter();
const user = ref(null);
const showCreateUserModal = ref(false);

onMounted(() => {
    
  onAuthStateChanged(auth, (currentUser) => {
    user.value = currentUser;
  });
});

const handleLogout = async () => {
  try {
    await logout();
    router.push('/login');
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    alert('Error al cerrar sesión');
  }
};
</script>