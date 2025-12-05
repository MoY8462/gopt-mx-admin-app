import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import { getAuth, onAuthStateChanged } from "firebase/auth";

const routes = [
    { path: '/', name: 'Home', component: () => import('@/views/Home.vue'), meta: { requiresAuth: true } },
    { path: '/login', name: 'Login', component: () => import('@/views/Login.vue') },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});


router.beforeEach((to, from, next) => {
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
    const auth = getAuth(); // Obtiene la instancia de Auth

    // Si la ruta requiere autenticación y no hay usuario logueado
    if (requiresAuth && !auth.currentUser) {
        next('/login'); // Redirige a Login
    } else {
        next(); // Permite el paso
    }
});

export default router;
