<template>
  <div>
    <h2>Iniciar Sesión</h2>
    <input v-model="email" type="email" placeholder="Correo Electrónico" />
    <input v-model="password" type="password" placeholder="Contraseña" />
    <button @click="handleLogin">Ingresar</button>
    <!--<button @click="handleRegister">Registrarse</button>-->
  </div>

</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { loginWithEmail } from '@/firebase'; 

const email = ref('');
const password = ref('');
const router = useRouter();

const handleLogin = async () => {
  try {
    await loginWithEmail(email.value, password.value);
    alert('¡Login exitoso!');
    router.push('/'); 
  } catch (error) {
    console.error(error.message);
    alert('Error al iniciar sesión: ' + error.message);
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