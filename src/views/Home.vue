<template>
    <div>
        <h1>Bienvenido a la Página de Inicio</h1>
        <p v-if="user">Usuario: {{ user.email }}</p>
        <p>Esta es la página principal de la aplicación.</p>
        <button @click="handleLogout">Cerrar Sesión</button>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { auth, logout, onAuthStateChanged } from '../firebase';

const router = useRouter();
const user = ref(null);

onMounted(() => {
    
  onAuthStateChanged(auth, (currentUser) => {
    user.value = currentUser;
  });
});

const handleLogout = async () => {
  try {
    await logsout();
    router.push('/login');
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    alert('Error al cerrar sesión');
  }
};
</script>