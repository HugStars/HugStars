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

    <footer class="app_footer">
        <p>© HugStars</p>
        <p>加载耗时: {{ loadTime }}ms</p>
        <p v-if="visitCount">访问量：{{ visitCount }}</p>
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
const visitCount = ref('')

const navItems = [
    { name: '首页', path: '/' },
    { name: '项目', path: '/project' },
    { name: '网站', path: '/website' },
    // { name: '联系', path: '/contact' },
]

function navigate(path) {
    router.replace(path)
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
    --bg_card: #fff;
    --text_main: #1a1a1a;
    --text_secondary: #666;
    --text_light: #94a3b8;
    --border: #ececec;
    --shadow_hover: 0 4px 16px rgba(9, 212, 182, 0.12);
    --radius_card: 12px;
    --radius_btn: 8px;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
}

body {
    height: 100%;
    background: var(--bg_main);
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

::-webkit-scrollbar {
    width: 4px;
    height: 4px;
}

::-webkit-scrollbar-track {
    background: transparent;
}

::-webkit-scrollbar-thumb {
    border-radius: 3px;
    background: #ddd;
}

.message_box {
    position: fixed;
    top: -60px;
    right: 50%;
    transform: translateX(50%);
    max-width: 300px;
    padding: 10px 16px;
    border-radius: 12px;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    font-size: 14px;
    z-index: 9999;
    transition: all 0.2s;
}

.message_box.show {
    top: 40px;
}

.message_box.success {
    background: #E6FBF8;
    color: var(--primary);
}

.message_box.error {
    background: #F6E1E1;
    color: #ff5c5c;
}

.app_nav {
    position: fixed;
    z-index: 1000;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    height: 60px;
    align-items: center;
    justify-content: center;
    background: rgba(249, 249, 249, 0.85);
    backdrop-filter: blur(12px);
}

.nav_inner {
    display: flex;
    width: 100%;
    max-width: 1000px;
    padding: 0 24px;
    align-items: center;
    justify-content: flex-end;
}

.nav_btn {
    position: relative;
    padding: 10px 20px;
    border: none;
    background: transparent;
    color: var(--text_secondary);
    font-family: inherit;
    font-size: 15px;
    font-weight: 500;
    transition: color 0.2s;
    cursor: pointer;
}

.nav_btn:hover,
.nav_btn.active {
    color: var(--primary);
}

.nav_btn.active {
    font-weight: 600;
}

.nav_btn.active::after {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 30px;
    height: 2px;
    border-radius: 1px;
    background: var(--primary);
    transform: translateX(-50%);
    content: "";
}

.app_body {
    display: flex;
    max-width: 1000px;
    height: 100%;
    margin: 0 auto;
    padding-top: 60px;
}

.app_sidebar {
    position: fixed;
    top: 60px;
    left: 50%;
    width: 240px;
    height: calc(100vh - 60px);
    overflow-y: auto;
    padding: 24px 16px;
    transform: translateX(calc(-50% - 370px));
}

.app_content {
    flex: 1;
    margin-left: 260px;
    padding: 20px;
    padding-bottom: 80px;
}

@media screen and (max-width:1050px) {
    .app_body {
        max-width: 100%;
    }

    .app_sidebar {
        position: relative;
        top: auto;
        left: auto;
        width: 240px;
        height: fit-content;
        flex-shrink: 0;
        padding: 20px;
        transform: none;
    }

    .app_content {
        margin-left: 20px;
    }
}

@media screen and (max-width:768px) {
    .app_body {
        flex-direction: column;
    }

    .app_sidebar {
        width: 100%;
        height: fit-content;
        padding: 16px;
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

@media screen and (max-width:480px) {
    .nav_btn {
        padding: 6px 12px;
        font-size: 13px;
    }
}

.app_footer {
    position: fixed;
    z-index: 100;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    gap: 12px;
    padding: 12px 24px;
    align-items: center;
    justify-content: center;
    border-top: 1px solid var(--border);
    background: #ffffff99;
    color: var(--text_light);
    backdrop-filter: blur(12px);
    font-size: 12px;
}
</style>