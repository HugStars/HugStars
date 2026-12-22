<template>
    <div class="sidebar_inner">
        <div class="profile_section" style="animation-delay: 0ms">
            <div class="avatar_container">
                <img class="avatar_img" src="/assets/avatars.png" alt="avatar">
            </div>
            <div class="profile_info">
                <h2 class="profile_name">HugStars</h2>
                <p class="profile_title">{{ status }}</p>
                <p v-if="earphone" class="profile_earphone">
                    <svg class="earphone_icon" viewBox="0 0 1024 1024">
                        <path d="M245.312 448a266.688 266.688 0 1 1 533.376 0v59.84c-6.72 2.56-13.44 5.632-20.288 8.768l-3.584 1.6-2.816 1.28c-15.168 6.784-43.84 19.584-54.784 51.84-3.968 11.776-3.904 24.32-3.84 36.032V800.64c-0.064 11.648-0.128 24.192 3.84 35.968 10.88 32.32 39.616 45.12 54.784 51.84l2.752 1.28 3.648 1.664c15.488 7.04 30.08 13.76 45.312 14.976 16.896 1.408 34.112-2.24 48.96-10.624 13.568-7.552 23.68-19.968 33.984-32.512l2.496-3.008c3.712-4.48 8.32-9.792 13.248-15.552 8.96-10.432 19.264-22.4 27.712-33.408 14.016-18.304 28.032-40.256 34.944-65.728a157.376 157.376 0 0 0 0-83.072c-5.056-18.56-14.144-34.816-26.24-51.968a1089.92 1089.92 0 0 0-46.848-59.328l-0.768-0.96a308.224 308.224 0 0 1-3.392-4.16c-3.136-4.032-7.424-9.472-10.624-13.12a84.352 84.352 0 0 0-34.56-25.472v-59.52A330.688 330.688 0 0 0 181.376 448v59.968c-21.824 9.6-36.288 27.392-45.952 39.296l-2.56 3.072-0.768 0.96c-19.456 23.616-35.2 42.688-46.848 59.264-12.096 17.152-21.184 33.472-26.24 51.968a157.312 157.312 0 0 0 0 83.072c6.912 25.472 20.928 47.424 34.944 65.728 8.448 11.072 18.688 22.976 27.776 33.408 4.928 5.76 9.472 11.072 13.184 15.552l1.28 1.472c14.592 17.92 39.616 48.32 84.16 44.672 15.296-1.216 29.888-7.872 45.312-14.976l3.648-1.664 2.752-1.28c11.648-5.248 23.04-10.368 32.128-18.304 26.56-23.104 26.56-53.632 26.56-71.232V609.152c0-17.664 0-48.192-26.56-71.296-9.088-7.872-20.48-13.056-32.128-18.368l-2.752-1.28-3.584-1.6a345.792 345.792 0 0 0-20.352-8.768V448zM213.12 565.312h0.256c0.64 0 1.216 0 1.856 0.128 2.56 0.192 6.08 1.28 27.52 11.072 16.384 7.424 18.368 8.704 19.456 9.6 1.92 1.728 2.688 3.072 3.328 5.632 0.96 3.84 1.216 8.896 1.216 18.56v187.392c0 9.664-0.256 14.72-1.28 18.56a9.408 9.408 0 0 1-3.264 5.568c-1.088 0.96-3.072 2.24-19.456 9.664-21.44 9.792-24.96 10.88-27.52 11.072a16.448 16.448 0 0 1-12.224-3.392c-5.12-3.648-10.368-9.472-18.688-19.584-5.824-7.104-11.264-13.44-16.576-19.52a560.128 560.128 0 0 1-22.976-27.648c-11.904-15.68-20.288-29.888-24.064-43.712a93.312 93.312 0 0 1 0-49.408c2.304-8.448 6.912-17.856 16.832-31.936 10.176-14.336 24.32-31.616 44.8-56.448 8.96-10.88 14.336-17.28 20.032-21.568a16.832 16.832 0 0 1 10.752-4.032z m597.76 0c3.84 0 7.552 1.024 10.56 2.688 1.472 0.896 3.84 2.752 7.552 7.04 2.688 2.944 4.352 5.12 6.336 7.68 1.664 2.176 3.584 4.672 6.528 8.192 20.416 24.832 34.56 42.112 44.736 56.448 9.92 14.08 14.464 23.488 16.832 32 4.416 16.192 4.416 33.088 0 49.28-3.84 13.888-12.16 28.16-24.064 43.776-7.68 10.048-15.104 18.56-23.04 27.648-5.248 6.08-10.688 12.416-16.512 19.52-14.592 17.664-16.768 19.456-18.368 20.352a22.208 22.208 0 0 1-12.544 2.624c-2.56-0.192-6.08-1.28-27.52-11.072a112.704 112.704 0 0 1-18.688-9.6c-3.136-2.304-4.096-3.84-4.736-5.76a21.376 21.376 0 0 1-0.32-3.008 290.176 290.176 0 0 1-0.256-15.424V610.304c0-7.68 0-12.16 0.256-15.424a21.312 21.312 0 0 1 0.32-3.072c0.64-1.856 1.6-3.392 4.736-5.632 4.032-2.944 9.344-5.44 18.688-9.664 21.44-9.792 24.96-10.88 27.52-11.136a23.424 23.424 0 0 1 1.984 0z" fill="currentColor" />
                    </svg>
                    <span class="earphone_text">耳机 {{ earphone.battery }}%</span>
                </p>
                <p v-if="media && media.title" class="profile_media" :class="{ paused: media.playing === false }"
                    :title="mediaTitle">
                    <svg class="media_icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
                    </svg>
                    <span class="media_text">{{ mediaTitle }}</span>
                </p>
            </div>
        </div>

        <div class="menu_section" style="animation-delay: 100ms">
            <a href="https://github.com/HugStars" target="_blank" rel="noopener noreferrer" class="menu_item"
                title="@HugStars">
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
                <span class="menu_text email">super@hugstars.top</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const status = ref('')
const earphone = ref(null)
const media = ref(null)

const mediaTitle = computed(() => {
    if (!media.value) return ''
    return [media.value.title, media.value.artist].filter(Boolean).join(' - ')
})

// 状态与访问量互不依赖，进入页面时立即发起
fetch('https://worker.hugstars.top/api/my_status').then(res => res.json()).then(data => {
    if (data.code !== 0) return
    status.value = data.data.time_form_now + ' ' + data.data.exe_name
    earphone.value = data.data.earphone || null
    media.value = data.data.media || null
}).catch(() => { })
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
    transition: transform 0.3s;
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
    line-height: 40px;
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

.profile_earphone,
.profile_media {
    display: inline-flex;
    align-items: center;
    align-self: center;
    justify-content: center;
    gap: 4px;
    max-width: 100%;
    margin: 0;
    padding: 2px 8px;
    border-radius: 999px;
    background: var(--primary_light);
    color: var(--primary);
    font-size: 12px;
    line-height: 16px;
}

.profile_media.paused {
    opacity: 0.65;
}

.earphone_icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
}

.earphone_text,
.media_text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.media_icon {
    width: 13px;
    height: 13px;
    flex-shrink: 0;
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
    transition: all 0.25s;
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

.email {
    user-select: auto;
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
        flex-direction: row;
    }

    .avatar_container {
        width: 50px;
        height: 50px;
        margin: 0 auto 8px;
    }

    .profile_name {
        font-size: 16px;
    }

    .menu_section {
        align-items: center;
        gap: 0;
    }

    .menu_item {
        padding: 8px 12px;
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