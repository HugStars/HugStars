import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            name: 'home',
            path: '/',
            component: () => import('@/view/Home.vue'),
            meta: {
                title: '首页 - HugStars'
            },
        },
        {
            name: 'project',
            path: '/project',
            component: () => import('@/view/Project.vue'),
            meta: {
                title: '项目 - HugStars'
            },
        },
        {
            name: 'website',
            path: '/website',
            component: () => import('@/view/Website.vue'),
            meta: {
                title: '网站 - HugStars'
            },
        },
        {
            name: 'contact',
            path: '/contact',
            component: () => import('@/view/Contact.vue'),
            meta: {
                title: '联系 - HugStars'
            },
        }
    ],
})

router.beforeEach((to, from) => {
    if (to.meta.title) {
        document.title = to.meta.title;
    }
})

export default router
