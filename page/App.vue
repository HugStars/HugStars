<template>
    <nav class="app_nav">
        <div class="nav_inner">
            <button v-for="item in navItems" :key="item.path"
                :class="['nav_btn', { active: currentPath === item.path }]" @click="navigate(item.path)">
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
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Sidebar from './components/Sidebar.vue'

const route = useRoute()
const router = useRouter()

const currentPath = ref('/')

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
})

watch(() => route.path, (newPath) => {
    currentPath.value = newPath
})
</script>

<style>
@import "./assets/css/message.css";

:root {
    --primary: #09d4b6;
    --primary_hover: #06b692;
    --primary_pressed: #059a78;
    --primary_light: rgba(9, 212, 182, 0.08);
    --primary_dark: rgba(9, 212, 182, 0.15);
    --primary_gradient: linear-gradient(135deg, #09d4b6 0%, #06b692 50%, #059a78 100%);
    --primary_text: linear-gradient(135deg, #06b692 0%, #059a78 50%, #047d64 100%);
    --bg_main: #f9f9f9;
    --bg_card: #ffffff;
    --bg_sidebar: #ffffff;
    --text_main: #1a1a1a;
    --text_secondary: #666666;
    --text_light: #999999;
    --border: #ececec;
    --shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02);
    --shadow_card: 0 2px 8px rgba(0, 0, 0, 0.04);
    --shadow_hover: 0 4px 16px rgba(9, 212, 182, 0.12);
    --radius_card: 12px;
    --radius_btn: 8px;
    --radius_avatar: 12px;
    --font_family: "PingFang SC", "Microsoft YaHei", -apple-system, sans-serif;
}

@font-face {
    font-family: YSHaoShenTi;
    src: url('/assets/YSHaoShenTi.woff2') format('woff2');
    font-display: swap;
}

* {
    padding: 0;
    margin: 0;
    outline: 0;
    box-sizing: border-box;
    user-select: none;
    -webkit-user-drag: none;
    -webkit-tap-highlight-color: transparent;
}

html,
body {
    height: 100%;
    font-family: var(--font_family);
    background: var(--bg_main);
    color: var(--text_main);
}

#app {
    height: 100%;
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

::-webkit-scrollbar-thumb:hover {
    background: #ccc;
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
    -webkit-backdrop-filter: blur(12px);
}

.nav_inner {
    width: 100%;
    max-width: 1000px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 24px;
}

.nav_brand {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
}

.brand_icon {
    font-size: 20px;
    color: var(--primary);
}

.brand_name {
    font-size: 20px;
    font-weight: 700;
    color: var(--text_main);
}

.nav_links {
    display: flex;
    gap: 0;
}

.nav_btn {
    position: relative;
    padding: 10px 20px;
    border: none;
    background: transparent;
    color: var(--text_secondary);
    font-size: 15px;
    font-weight: 500;
    border-radius: 0;
    cursor: pointer;
    transition: color 0.2s ease;
    font-family: inherit;
}

.nav_btn:hover {
    color: var(--primary);
}

.nav_btn.active {
    color: var(--primary);
    font-weight: 600;
}

.nav_btn.active::after {
    content: '';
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
    width: 100%;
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
    min-height: calc(100vh - 60px);
}

@media screen and (max-width: 1050px) {
    .app_body {
        max-width: 100%;
        padding-left: 0;
        padding-right: 0;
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
        padding-top: 60px;
    }

    .app_sidebar {
        width: 100%;
        padding: 16px;
        height: fit-content;
    }

    .app_content {
        margin-left: 0;
        padding: 16px;
        margin-top: 0;
    }

    .nav_inner {
        padding: 0 16px;
    }

    .brand_name {
        font-size: 18px;
    }

    .brand_icon {
        font-size: 18px;
    }

    .nav_btn {
        padding: 8px 16px;
        font-size: 14px;
    }
}

@media screen and (max-width: 480px) {
    .brand_name {
        font-size: 16px;
    }

    .brand_icon {
        font-size: 16px;
    }

    .nav_btn {
        padding: 6px 12px;
        font-size: 13px;
    }

    .app_content {
        padding: 12px;
    }
}
</style>
