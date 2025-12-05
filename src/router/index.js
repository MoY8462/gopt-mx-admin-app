import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import { auth } from '../firebase';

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
    const user = auth.currentUser;

    // Si la ruta requiere autenticación y no hay usuario logueado
    if (requiresAuth && !user) {
        next('/login'); // Redirige a Login
    } else if (to.path === '/login' && user) {
        // Si ya está autenticado y trata de ir a login, redirigir a home
        next('/');
    } else {
        next(); // Permite el paso
    }
});

export default router;
