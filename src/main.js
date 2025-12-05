import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'
import { auth, onAuthStateChanged } from './firebase'

// Esperar a que Firebase verifique el estado de autenticación antes de montar la app
let app;

onAuthStateChanged(auth, () => {
  if (!app) {
    app = createApp(App).use(router).mount('#app');
  }
});