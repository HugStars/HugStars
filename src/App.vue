<template>
    <nav class="app_nav">
        <div class="nav_inner">
            <button v-for="(item, index) in navItems" :key="item.path" :ref="el => setNavRef(el, index)"
                :class="['nav_btn', { active: currentPath === item.path }]" @click="navigate(item.path)">
                {{ item.name }}
            </button>
            <span class="nav_indicator" :style="indicatorStyle"></span>
        </div>
    </nav>

    <div class="app_body">
        <aside class="app_sidebar">
            <Sidebar />
        </aside>

        <main class="app_content">
            <div class="page_stage">
                <router-view v-slot="{ Component }">
                    <transition name="page" :duration="{ enter: 700, leave: 280 }" @enter="restoreScroll" appear>
                        <keep-alive>
                            <component :is="Component" />
                        </keep-alive>
                    </transition>
                </router-view>
            </div>
        </main>
    </div>

    <footer class="app_footer">
        <p>✨ By HugStars.</p>
        <p>加载耗时: {{ loadTime }}ms</p>
        <p v-if="visitCount">访问量：{{ visitCount }}</p>
    </footer>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Sidebar from './components/Sidebar.vue'

const route = useRoute()
const router = useRouter()
const currentPath = ref(route.path)
const loadTime = performance.now().toFixed(2)
const visitCount = ref('')
const navRefs = ref([])
const indicatorStyle = ref({})
const scrollPositions = new Map()

// 访问量与侧边栏状态互不依赖，提前发起请求
fetch('https://worker.hugstars.top/api/visits').then(res => res.json()).then(data => {
    if (data.code === 0 && data.data.visits) visitCount.value = data.data.visits
}).catch(() => { })

const navItems = [
    { name: '首页', path: '/' },
    { name: '项目', path: '/project' },
    { name: '网站', path: '/website' },
    { name: '联系', path: '/contact' }
]

// 收集导航按钮实例，供指示条计算位置
function setNavRef(el, index) {
    if (el) navRefs.value[index] = el
}

// 根据当前激活按钮同步导航指示条的位置
function updateIndicator() {
    const activeIndex = navItems.findIndex(item => item.path === currentPath.value)
    const btn = navRefs.value[activeIndex]
    if (!btn) return

    indicatorStyle.value = {
        left: `${btn.offsetLeft + (btn.offsetWidth - 30) / 2}px`,
        top: `${btn.offsetTop + btn.offsetHeight - 2}px`,
        opacity: 1
    }
}

// 切换页面前记录当前页面的滚动位置
const removeBeforeEach = router.beforeEach((to, from) => {
    scrollPositions.set(from.path, window.scrollY)
})

// 页面进入后还原该页面上次的滚动位置
function restoreScroll() {
    const top = scrollPositions.get(route.path) ?? 0
    requestAnimationFrame(() => window.scrollTo({ top }))
}

function navigate(path) {
    router.replace(path)
}

onMounted(async () => {
    currentPath.value = route.path
    await nextTick()
    updateIndicator()

    window.addEventListener('resize', updateIndicator)
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', updateIndicator)
    removeBeforeEach()
})

watch(() => route.path, async (newPath) => {
    currentPath.value = newPath
    await nextTick()
    updateIndicator()
})
</script>

<style>
:root {
    --primary: #09d4b6;
    --primary_hover: #06b692;
    --primary_light: rgba(9, 212, 182, 0.08);
    --bg_main: var(--wa_color_canvas);
    --bg_card: var(--wa_color_surface);
    --bg_input: #ffffff;
    --bg_track: #f0f4f8;
    --bg_nav: rgba(238, 238, 238, 0.56);
    --text_main: var(--wa_color_text);
    --text_secondary: var(--wa_color_text_muted);
    --text_light: #94a3b8;
    --border: #ececec;
    --border_input: #e2e2e2;
    --border_card: var(--wa_color_border);
    --border_nav: rgba(0, 0, 0, 0.06);
    --shadow_card: 0 2px 8px rgba(0, 0, 0, 0.04);
    --shadow_card_hover: 0 8px 24px rgba(0, 0, 0, 0.08);
    --bg_skeleton: #e9e9e9;
    --bg_skeleton_shine: #f7f7f7;
    --scroll_thumb: #dddddd;
    --tooltip_bg: rgba(23, 23, 23, 0.92);
    --tooltip_text: #ffffff;
    --tooltip_shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
    --focus_ring: rgba(9, 212, 182, 0.12);
    --message_bg: rgba(0, 0, 0, 0.8);
    --message_text: #ffffff;
    --message_success_bg: #e6fbf8;
    --message_error_bg: #f6e1e1;
    --danger: #ff5c5c;
    --radius_card: 12px;
    --radius_btn: 8px;
}

[data-theme='dark'] {
    --primary_hover: #2bdcc2;
    --primary_light: rgba(9, 212, 182, 0.14);
    --bg_input: #2a2a2a;
    --bg_track: #2a2a2a;
    --bg_nav: rgba(20, 20, 20, 0.72);
    --text_light: #8a94a6;
    --border: #2c2c2c;
    --border_input: #3a3a3a;
    --border_nav: rgba(255, 255, 255, 0.08);
    --shadow_card: 0 2px 8px rgba(0, 0, 0, 0.24);
    --shadow_card_hover: 0 8px 24px rgba(0, 0, 0, 0.4);
    --bg_skeleton: #2a2a2a;
    --bg_skeleton_shine: #343434;
    --scroll_thumb: #3a3a3a;
    --tooltip_bg: #edededf2;
    --tooltip_text: #141414;
    --tooltip_shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    --focus_ring: rgba(9, 212, 182, 0.24);
    --message_bg: rgba(0, 0, 0, 0.86);
    --message_success_bg: rgba(9, 212, 182, 0.16);
    --message_error_bg: rgba(255, 92, 92, 0.16);
    --danger: #ff7875;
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

.card {
    background: var(--bg_card);
    border: 1px solid var(--border_card);
    border-radius: var(--radius_card);
    box-shadow: var(--shadow_card);
}

::-webkit-scrollbar {
    width: 0;
    height: 0;
}

::-webkit-scrollbar-track {
    background: transparent;
}

::-webkit-scrollbar-thumb {
    border-radius: 3px;
    background: var(--scroll_thumb);
}

.message_box {
    position: fixed;
    top: -60px;
    right: 50%;
    transform: translateX(50%);
    max-width: 300px;
    padding: 10px 16px;
    border-radius: 12px;
    background: var(--message_bg);
    color: var(--message_text);
    font-size: 14px;
    z-index: 9999;
    transition: all 0.2s;
}

.message_box.show {
    top: 40px;
}

.message_box.success {
    background: var(--message_success_bg);
    color: var(--primary);
}

.message_box.error {
    background: var(--message_error_bg);
    color: var(--danger);
}

.app_nav {
    position: fixed;
    z-index: 1000;
    top: 0;
    right: 0;
    left: 0;
    display: flex;
    height: 60px;
    height: calc(60px + env(safe-area-inset-top, 0px));
    padding-top: env(safe-area-inset-top, 0px);
    padding-right: env(safe-area-inset-right, 0px);
    padding-left: env(safe-area-inset-left, 0px);
    align-items: center;
    justify-content: center;
    /* border-bottom: 1px solid rgba(0, 0, 0, 0.06); */
    background: var(--bg_nav);
    backdrop-filter: blur(12px);
}

.nav_inner {
    position: relative;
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

.nav_indicator {
    position: absolute;
    width: 30px;
    height: 2px;
    border-radius: 1px;
    background: var(--primary);
    opacity: 0;
    pointer-events: none;
    transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        top 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        opacity 0.2s ease;
}

.app_body {
    display: flex;
    max-width: 1000px;
    height: 100%;
    margin: 0 auto;
    padding-top: 60px;
    padding-top: calc(60px + env(safe-area-inset-top, 0px));
}

.app_sidebar {
    position: fixed;
    top: 60px;
    top: calc(60px + env(safe-area-inset-top, 0px));
    left: 50%;
    width: 240px;
    height: calc(100vh - 60px);
    height: calc(100vh - 60px - env(safe-area-inset-top, 0px));
    overflow-y: auto;
    padding: 20px;
    transform: translateX(calc(-50% - 380px));
}

.app_content {
    flex: 1;
    min-width: 0;
    margin-left: 240px;
    padding: 20px 20px 80px 0;
}

.page_stage {
    position: relative;
}

.page-enter-active,
.page-leave-active {
    transition: opacity 0.28s ease, transform 0.28s ease;
    will-change: opacity, transform;
}

.page-leave-active {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    pointer-events: none;
}

.page-enter-from {
    opacity: 0;
    transform: translateY(16px);
}

.page-leave-to {
    opacity: 0;
    transform: translateY(-10px);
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
        margin-left: 0;
    }
}

@media screen and (max-width:768px) {
    .app_body {
        flex-direction: column;
    }

    .app_sidebar {
        width: 100%;
        height: fit-content;
        padding: 20px 20px 0;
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
    flex-wrap: wrap;
    gap: 12px;
    padding: 12px 24px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    align-items: center;
    justify-content: center;
    border-top: 1px solid var(--border_nav);
    background: var(--bg_nav);
    color: var(--text_light);
    backdrop-filter: blur(12px);
    font-size: 12px;
}
</style>