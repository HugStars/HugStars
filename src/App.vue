<template>
    <nav class="app_nav">
        <div class="nav_inner">
            <button v-for="item in navItems" :key="item.path" :class="['nav_btn', { active: currentPath === item.path }]" @click="navigate(item.path)">
                {{ item.name }}
            </button>
        </div>
    </nav>

    <div class="app_body">
        <aside class="app_sidebar">
            <Sidebar />
        </aside>

        <main class="app_content">
            <router-view></router-view>
        </main>
    </div>

    <footer class="app_footer">
        <div class="footer_left">
            <p>加载耗时: {{ loadTime }}ms</p>
            <p>访问量：{{ visitCount }}</p>
        </div>
        <div class="footer_right">
            <p>© HugStars</p>
        </div>
    </footer>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Sidebar from './components/Sidebar.vue'

const route = useRoute()
const router = useRouter()
const currentPath = ref('/')
const loadTime = performance.now().toFixed(2)
const visitCount = ref('-')

const navItems = [
    { name: '首页', path: '/' },
    { name: '项目', path: '/project' },
    { name: '网站', path: '/website' },
    { name: '联系', path: '/contact' },
]

function navigate(path) {
    router.push(path)
}

onMounted(() => {
    currentPath.value = route.path
    fetch('https://worker.hugstars.top/api/visits').then(res => res.json()).then(data => {
        if (data.code === 0 && data.data.visits) visitCount.value = data.data.visits
    }).catch(() => { })
})

watch(() => route.path, (newPath) => { currentPath.value = newPath })
</script>

<style>
:root {
    --primary: #09d4b6;
    --primary_hover: #06b692;
    --primary_light: rgba(9, 212, 182, 0.08);
    --bg_main: #f9f9f9;
    --bg_card: #ffffff;
    --text_main: #1a1a1a;
    --text_secondary: #666666;
    --text_light: #999999;
    --border: #ececec;
    --shadow_hover: 0 4px 16px rgba(9, 212, 182, 0.12);
    --radius_card: 12px;
    --radius_btn: 8px;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
}
html,
body,
#app {
    height: 100%;
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    background: var(--bg_main);
}

::-webkit-scrollbar {
    width: 4px;
    height: 4px;
}
::-webkit-scrollbar-track {
    background: transparent;
}
::-webkit-scrollbar-thumb {
    background: #ddd;
    border-radius: 3px;
}

.app_nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    background: rgba(249, 249, 249, 0.85);
    backdrop-filter: blur(12px);
}

.nav_inner {
    width: 100%;
    max-width: 1000px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 24px;
}

.nav_btn {
    position: relative;
    padding: 10px 20px;
    border: none;
    background: transparent;
    color: var(--text_secondary);
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: color 0.2s;
    font-family: inherit;
}

.nav_btn:hover,
.nav_btn.active {
    color: var(--primary);
}
.nav_btn.active {
    font-weight: 600;
}
.nav_btn.active::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 30px;
    height: 2px;
    background: var(--primary);
    border-radius: 1px;
}

.app_body {
    display: flex;
    padding-top: 60px;
    height: 100%;
    max-width: 1000px;
    margin: 0 auto;
}

.app_sidebar {
    position: fixed;
    left: 50%;
    top: 60px;
    transform: translateX(calc(-50% - 370px));
    width: 240px;
    padding: 24px 16px;
    height: calc(100vh - 60px);
    overflow-y: auto;
}

.app_content {
    flex: 1;
    margin-left: 260px;
    padding: 20px;
    padding-bottom: 80px;
}

@media screen and (max-width: 1050px) {
    .app_body {
        max-width: 100%;
    }
    .app_sidebar {
        position: relative;
        left: auto;
        top: auto;
        transform: none;
        width: 240px;
        height: fit-content;
        flex-shrink: 0;
        padding: 20px;
    }

    .app_content {
        margin-left: 20px;
    }
}

@media screen and (max-width: 768px) {
    .app_body {
        flex-direction: column;
    }
    .app_sidebar {
        width: 100%;
        padding: 16px;
        height: fit-content;
    }
    .app_content {
        margin-left: 0;
        padding: 20px 20px 80px;
    }
    .nav_inner {
        padding: 0 16px;
    }
    .nav_btn {
        padding: 8px 16px;
        font-size: 14px;
    }
}

@media screen and (max-width: 480px) {
    .nav_btn {
        padding: 6px 12px;
        font-size: 13px;
    }
}

.app_footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    background: rgba(249, 249, 249, 0.85);
    backdrop-filter: blur(12px);
    border-top: 1px solid var(--border);
    z-index: 100;
}

.footer_left {
    display: flex;
    gap: 24px;
}
.footer_left p,
.footer_right p {
    font-size: 12px;
    color: var(--text_light);
    margin: 0;
}

@media screen and (max-width: 768px) {
    .app_footer {
        padding: 12px 16px;
    }
    .footer_left {
        gap: 12px;
    }
    .footer_left p,
    .footer_right p {
        font-size: 11px;
    }
}
</style>