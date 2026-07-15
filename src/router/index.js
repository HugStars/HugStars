import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            name: 'home',
            path: '/',
            component: () => import('@/view/Home.vue'),
        },
        {
            name: 'project',
            path: '/project',
            component: () => import('@/view/Project.vue'),
        },
        {
            name: 'website',
            path: '/website',
            component: () => import('@/view/Website.vue'),
        },
        {
            name: 'contact',
            path: '/contact',
            component: () => import('@/view/Contact.vue'),
        }
    ],
})

export default router
