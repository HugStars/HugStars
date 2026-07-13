<template>
    <div class="sidebar_inner">
        <div class="profile_section" style="animation-delay: 0ms">
            <div class="avatar_container">
                <img class="avatar_img" src="/assets/avatars.png" alt="avatar">
            </div>
            <div class="profile_info">
                <h2 class="profile_name">HugStars</h2>
                <p class="profile_title">{{ status }}</p>
            </div>
        </div>

        <div class="menu_section" style="animation-delay: 100ms" title="@HugStars">
            <a href="https://github.com/HugStars" target="_blank" rel="noopener noreferrer" class="menu_item">
                <svg class="menu_icon" viewBox="0 0 24 24" fill="currentColor">
                    <path
                        d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span class="menu_text">@HugStars</span>
            </a>

            <div class="menu_item" title="super@hugstars.top">
                <svg class="menu_icon" viewBox="0 0 24 24" fill="currentColor">
                    <path
                        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <span class="menu_text">super@hugstars.top</span>
            </div>

            <div class="menu_item">
                <span class="menu_icon">👁</span>
                <span class="menu_text">访问次数</span>
                <span class="menu_value">{{ visitCount }}</span>
            </div>

            <div class="menu_item">
                <span class="menu_icon">📦</span>
                <span class="menu_text">项目</span>
                <span class="menu_value">{{ repoCount }}</span>
            </div>

            <div class="menu_item">
                <span class="menu_icon">🌐</span>
                <span class="menu_text">网站</span>
                <span class="menu_value">{{ siteCount }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const status = ref('')
const visitCount = ref('-')
const repoCount = ref(6)
const siteCount = ref(3)

onMounted(() => {
    fetch('https://worker.hugstars.top/api/visits').then(res => res.json()).then(data => {
        if (data.code === 0 && data.data.visits) {
            visitCount.value = data.data.visits
        }
    }).catch(() => { })

    fetch('https://worker.hugstars.top/api/my_status').then(res => res.json()).then(data => {
        if (!data.code === 0) return
        status.value = data.data.time_form_now + ' ' + data.data.exe_name
    }).catch(() => { })
})
</script>

<style scoped>
.sidebar_inner {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.profile_section,
.menu_section {
    opacity: 0;
    transform: translateY(10px);
    animation: fadeInUp 0.4s ease forwards;
}

@keyframes fadeInUp {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.profile_section {
    text-align: center;
}

.avatar_container {
    width: 80px;
    height: 80px;
    margin: 0 auto 12px;
}

.avatar_img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.avatar_container:hover .avatar_img {
    transform: scale(1.05);
}

.profile_info {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.profile_name {
    font-size: 18px;
    font-weight: 600;
    color: var(--text_main);
    margin: 0;
}

.profile_title {
    height: 20px;
    line-height: 20px;
    font-size: 13px;
    color: var(--primary);
    font-weight: 500;
    margin: 0;
}

.menu_section {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.menu_item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--radius_btn);
    color: var(--text_secondary);
    text-decoration: none;
    transition: all 0.25s ease;
    cursor: pointer;
    border: 1px solid transparent;
}

.menu_item:hover {
    background: var(--primary_light);
    color: var(--primary);
    border-color: var(--primary);
    transform: translateX(4px);
}

.menu_icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
}

.menu_text {
    flex: 1;
    font-size: 13px;
    font-weight: 500;
    text-align: left;
}

.menu_value {
    font-size: 13px;
    font-weight: 600;
    color: var(--text_main);
    flex-shrink: 0;
    max-width: 80px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.menu_item:hover .menu_value {
    color: var(--primary);
}

@media screen and (max-width: 768px) {
    .sidebar_inner {
        flex-direction: column;
        align-items: center;
        gap: 16px;
    }

    .profile_section,
    .menu_section {
        animation: none;
        opacity: 1;
        transform: none;
    }

    .profile_section {
        text-align: center;
    }

    .avatar_container {
        width: 50px;
        height: 50px;
        margin: 0 auto 8px;
    }

    .profile_name {
        font-size: 16px;
    }

    .profile_title {
        font-size: 11px;
    }

    .menu_section {
        flex-direction: row;
        gap: 8px;
    }

    .menu_item {
        padding: 8px 12px;
    }

    .menu_item span {
        display: none;
    }

    .menu_item svg,
    .menu_item .menu_icon {
        display: flex;
        width: 18px;
        height: 18px;
    }

    .menu_item:hover {
        transform: none;
    }
}
</style>
