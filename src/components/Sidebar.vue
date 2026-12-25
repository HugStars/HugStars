<template>
    <div class="sidebar_inner">
        <div class="profile_section" style="animation-delay: 0ms">
            <div class="avatar_container">
                <img class="avatar_img" src="/assets/avatars.png" alt="avatar">
            </div>
            <div class="profile_info">
                <h2 class="profile_name">HugStars</h2>
                <div class="profile_chips_collapse" :class="{ open: hasStatusItems }">
                    <div class="profile_chips_inner">
                        <div v-if="hasStatusItems" class="profile_chips">
                            <p v-if="currentStatus" class="profile_chip">
                                <DeviceIcon :name="currentStatus.icon" class="profile_chip_icon" />
                                <span class="profile_chip_text">{{ currentStatus.text }}</span>
                            </p>
                            <p v-if="currentEarphone" class="profile_chip">
                                <DeviceIcon name="earphone" class="profile_chip_icon" />
                                <span class="profile_chip_text">耳机 {{ currentEarphone.battery }}%</span>
                            </p>
                            <p v-if="currentMedia" class="profile_chip"
                                :class="{ paused: currentMedia.playing === false }" :title="currentMediaTitle">
                                <DeviceIcon :name="currentMediaIcon" class="profile_chip_icon" />
                                <span ref="mediaViewportRef" class="profile_chip_text media_viewport">
                                    <span class="media_track" :class="{ scrolling: mediaScrolling }"
                                        :style="{ '--media-duration': mediaDuration + 's' }">
                                        <span ref="mediaContentRef" class="media_content">{{ currentMediaTitle }}</span>
                                        <span v-if="mediaScrolling"
                                            class="media_content media_content_clone">{{ currentMediaTitle }}</span>
                                    </span>
                                </span>
                            </p>
                            <p v-if="phoneBattery !== null" class="profile_chip">
                                <PhoneStatusIcon :network="phoneNetworkType" :charging="phoneCharging"
                                    class="profile_chip_icon" />
                                <span class="profile_chip_text">手机 {{ phoneBattery }}%</span>
                            </p>
                            <a v-if="phoneLocation" class="profile_chip profile_location"
                                :href="phoneLocation.url" target="_blank" rel="noopener noreferrer"
                                :title="`点击在高德地图查看 ${phoneLocation.lat}, ${phoneLocation.lng}`">
                                <DeviceIcon name="location" class="profile_chip_icon" />
                                <span class="profile_chip_text">经纬度 {{ phoneLocation.lat }},
                                    {{ phoneLocation.lng }}</span>
                            </a>
                            <p v-if="watchBattery !== null" class="profile_chip">
                                <DeviceIcon name="watch" class="profile_chip_icon" />
                                <span class="profile_chip_text">手表 {{ watchBattery }}%</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="menu_section" style="animation-delay: 100ms">
            <a href="https://github.com/HugStars" target="_blank" rel="noopener noreferrer" class="menu_item"
                title="@HugStars">
                <span class="menu_icon_box">
                    <svg class="menu_icon" viewBox="0 0 24 24" fill="currentColor">
                        <path
                            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                </span>
                <span class="menu_text">@HugStars</span>
                <svg class="menu_arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                </svg>
            </a>

            <div class="menu_item" title="super@hugstars.top">
                <span class="menu_icon_box">
                    <svg class="menu_icon" viewBox="0 0 24 24" fill="currentColor">
                        <path
                            d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                </span>
                <span class="menu_text email">super@hugstars.top</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import DeviceIcon from './DeviceIcon.vue'
import PhoneStatusIcon from './PhoneStatusIcon.vue'

const statusData = ref(createEmptyStatus())
const timeTick = ref(Date.now())
const mediaViewportRef = ref(null)
const mediaContentRef = ref(null)
const mediaScrolling = ref(false)
const mediaDuration = ref(12)

const PC_TIME_HIDE_MS = 5 * 60 * 1000
const MEDIA_TTL_MS = 30 * 60 * 1000
const PHONE_TTL_MS = 60 * 60 * 1000
const WATCH_TTL_MS = 60 * 60 * 1000

let serverOffset = 0
let statusLoading = false
let refreshTimer = null
let clockTimer = null

function serverNow() {
    return timeTick.value + serverOffset
}

function formatPastTime(diffMs) {
    const seconds = Math.floor(Math.max(0, diffMs) / 1000)
    if (seconds < 60) return `${seconds}秒前`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}分钟前`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}小时前`
    if (seconds < 2592000) return `${Math.floor(seconds / 86400)}天前`
    if (seconds < 31536000) return `${Math.floor(seconds / 2592000)}个月前`
    return `${Math.floor(seconds / 31536000)}年前`
}

function isFresh(item, ttl) {
    const updatedAt = Number(item?.updated_at)
    if (!Number.isFinite(updatedAt) || updatedAt <= 0) return false
    return serverNow() - updatedAt <= ttl
}

function createEmptyStatus() {
    return {
        pc: null,
        phone: null,
        earphone: { pc: null, phone: null },
        media: { pc: null, phone: null },
        watch: null
    }
}

function byUpdatedAt(a, b) {
    return (b?.updated_at || 0) - (a?.updated_at || 0)
}

const currentStatus = computed(() => {
    const pc = statusData.value.pc
    const exeName = pc?.exe_name
    if (!exeName) return null

    const updatedAt = Number(pc.updated_at)
    const elapsed = Number.isFinite(updatedAt) && updatedAt > 0
        ? Math.max(0, serverNow() - updatedAt)
        : 0
    const timeText = elapsed >= PC_TIME_HIDE_MS ? formatPastTime(elapsed) : ''
    const text = [timeText, exeName].filter(Boolean).join(' ').trim()
    if (!text) return null

    return { icon: 'pc', text }
})

const currentEarphone = computed(() => {
    const entries = [
        statusData.value.earphone?.pc,
        statusData.value.earphone?.phone
    ].filter(item => item && Number.isFinite(Number(item.battery)))
    entries.sort(byUpdatedAt)
    return entries[0] || null
})

const currentMedia = computed(() => {
    const entries = [
        statusData.value.media?.pc,
        statusData.value.media?.phone
    ].filter(item => item?.title && isFresh(item, MEDIA_TTL_MS))
    entries.sort((a, b) => {
        const playingDiff = Number(Boolean(b.playing)) - Number(Boolean(a.playing))
        return playingDiff || byUpdatedAt(a, b)
    })
    return entries[0] || null
})

const currentMediaIcon = computed(() =>
    currentMedia.value?.type === 'video' ? 'video' : 'music'
)

const currentMediaTitle = computed(() => {
    const data = currentMedia.value
    if (!data) return ''
    return [data.title, data.artist].filter(Boolean).join(' - ')
})

const currentPhone = computed(() => {
    const item = statusData.value.phone
    return isFresh(item, PHONE_TTL_MS) ? item : null
})

const phoneBattery = computed(() => {
    const battery = Number(currentPhone.value?.battery)
    return Number.isFinite(battery) ? battery : null
})

const phoneNetworkType = computed(() => {
    const type = currentPhone.value?.network?.type
    if (type === 'wifi' || type === 'cellular' || type === 'ethernet') return type
    return ''
})

const phoneCharging = computed(() => currentPhone.value?.charging === true)

const phoneLocation = computed(() => {
    const location = currentPhone.value?.location
    if (!location || typeof location !== 'object') return null
    const latitude = Number(location.latitude)
    const longitude = Number(location.longitude)
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null
    const [mapLat, mapLng] = location.provider === 'gps'
        ? wgs84ToGcj02(latitude, longitude)
        : [latitude, longitude]
    const lat = latitude.toFixed(4)
    const lng = longitude.toFixed(4)
    const url = `https://ditu.amap.com/regeo?lng=${mapLng}&lat=${mapLat}`
        + `&name=${encodeURIComponent('当前定位')}`
    return { lat, lng, url }
})

const watchBattery = computed(() => {
    const item = statusData.value.watch
    const battery = Number(item?.battery)
    return isFresh(item, WATCH_TTL_MS) && Number.isFinite(battery) ? battery : null
})

const hasStatusItems = computed(() => Boolean(
    currentStatus.value ||
    currentEarphone.value ||
    currentMedia.value ||
    phoneBattery.value !== null ||
    phoneLocation.value ||
    watchBattery.value !== null
))

/** 判断坐标是否位于中国境外 */
function outOfChina(latitude, longitude) {
    return longitude < 72.004 || longitude > 137.8347 || latitude < 0.8293 || latitude > 55.8271
}

/** 计算 GCJ02 纬度偏移量 */
function transformLat(x, y) {
    let ret = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x))
    ret += (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3
    ret += (20 * Math.sin(y * Math.PI) + 40 * Math.sin(y / 3 * Math.PI)) * 2 / 3
    ret += (160 * Math.sin(y / 12 * Math.PI) + 320 * Math.sin(y * Math.PI / 30)) * 2 / 3
    return ret
}

/** 计算 GCJ02 经度偏移量 */
function transformLng(x, y) {
    let ret = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x))
    ret += (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3
    ret += (20 * Math.sin(x * Math.PI) + 40 * Math.sin(x / 3 * Math.PI)) * 2 / 3
    ret += (150 * Math.sin(x / 12 * Math.PI) + 300 * Math.sin(x / 30 * Math.PI)) * 2 / 3
    return ret
}

/**
 * WGS84 坐标转换为高德 GCJ02 坐标
 * @param {number} latitude 纬度
 * @param {number} longitude 经度
 * @returns {[number, number]} [纬度, 经度]
 */
function wgs84ToGcj02(latitude, longitude) {
    if (outOfChina(latitude, longitude)) return [latitude, longitude]
    const a = 6378245.0
    const ee = 0.00669342162296594323
    let dLat = transformLat(longitude - 105, latitude - 35)
    let dLng = transformLng(longitude - 105, latitude - 35)
    const radLat = latitude / 180 * Math.PI
    let magic = Math.sin(radLat)
    magic = 1 - ee * magic * magic
    const sqrtMagic = Math.sqrt(magic)
    dLat = (dLat * 180) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI)
    dLng = (dLng * 180) / (a / sqrtMagic * Math.cos(radLat) * Math.PI)
    return [latitude + dLat, longitude + dLng]
}

function applyStatusData(data) {
    const receivedAt = Date.now()
    const serverTime = Number(data?.now)
    serverOffset = Number.isFinite(serverTime) ? serverTime - receivedAt : 0
    timeTick.value = receivedAt
    statusData.value = {
        pc: data?.pc || null,
        phone: data?.phone || null,
        earphone: {
            pc: data?.earphone?.pc || null,
            phone: data?.earphone?.phone || null
        },
        media: {
            pc: data?.media?.pc || null,
            phone: data?.media?.phone || null
        },
        watch: data?.watch || null
    }
}

function loadStatus() {
    if (statusLoading) return
    statusLoading = true

    fetch('https://worker.hugstars.top/api/my_status', { cache: 'no-store' })
        .then(res => res.json())
        .then(res => {
            if (res.code !== 0) return
            applyStatusData(res.data)
        })
        .catch(() => { })
        .finally(() => {
            statusLoading = false
        })
}

async function updateMediaScroll() {
    await nextTick()
    const viewport = mediaViewportRef.value
    const content = mediaContentRef.value
    if (!viewport || !content || !currentMedia.value) {
        mediaScrolling.value = false
        return
    }

    const contentWidth = content.offsetWidth
    const viewportStyle = window.getComputedStyle(viewport)
    const horizontalPadding = (parseFloat(viewportStyle.paddingLeft) || 0) +
        (parseFloat(viewportStyle.paddingRight) || 0)
    // 视口带内边距时需扣除左右留白再判断文字是否溢出
    const overflow = contentWidth - (viewport.clientWidth - horizontalPadding) > 1
    mediaScrolling.value = overflow
    mediaDuration.value = Math.max(8, Math.ceil(contentWidth / 36))
}

watch(currentMediaTitle, () => {
    mediaScrolling.value = false
    updateMediaScroll()
})

onMounted(() => {
    loadStatus()
    refreshTimer = window.setInterval(loadStatus, 60 * 1000)
    clockTimer = window.setInterval(() => {
        timeTick.value = Date.now()
    }, 30 * 1000)
    window.addEventListener('resize', updateMediaScroll)
})

onBeforeUnmount(() => {
    if (refreshTimer) window.clearInterval(refreshTimer)
    if (clockTimer) window.clearInterval(clockTimer)
    window.removeEventListener('resize', updateMediaScroll)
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

.profile_chips_collapse {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.28s ease;
}

.profile_chips_collapse.open {
    grid-template-rows: 1fr;
}

.profile_chips_inner {
    min-height: 0;
    padding-top: 2px;
    overflow: hidden;
}

.profile_chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
    width: 100%;
}

.profile_chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    min-width: 0;
    max-width: min(100%, 208px);
    margin: 0;
    color: var(--primary);
    font-size: 13px;
    line-height: 18px;
}

.profile_chip.paused {
    opacity: 0.65;
}

.profile_location {
    text-decoration: none;
    cursor: pointer;
}

.profile_location:hover .profile_chip_text {
    text-decoration: underline;
    text-underline-offset: 2px;
}

.profile_chip :deep(.profile_chip_icon) {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: inherit;
}

.profile_chip_text {
    min-width: 0;
    padding: 2px 8px;
    border-radius: 8px;
    background: var(--primary_light);
    background: color-mix(in srgb, var(--primary_light) 60%, transparent);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.media_viewport {
    display: block;
}

.media_track {
    display: inline-flex;
    white-space: nowrap;
    will-change: transform;
}

.media_track.scrolling {
    animation: media_scroll var(--media-duration, 12s) linear infinite;
}

.media_track.scrolling .media_content {
    padding-right: 24px;
}

.media_content {
    flex-shrink: 0;
}

@keyframes media_scroll {
    from {
        transform: translateX(0);
    }

    to {
        transform: translateX(-50%);
    }
}

@media (prefers-reduced-motion: reduce) {
    .media_track.scrolling {
        animation: none;
    }

    .media_content_clone {
        display: none;
    }
}

.menu_section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
}

.menu_item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 6px;
    border: 1px solid var(--border_card);
    border-radius: var(--radius_card);
    background: var(--bg_card);
    box-shadow: var(--shadow_card);
    color: var(--text_secondary);
    text-decoration: none;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s, transform 0.2s, box-shadow 0.2s;
}

.menu_item:hover {
    border-color: var(--primary);
    border-color: color-mix(in srgb, var(--primary) 45%, var(--border_card));
    color: var(--primary);
    transform: translateY(-1px);
    box-shadow: var(--shadow_card_hover);
}

.menu_item:active {
    transform: translateY(0);
}

.menu_icon_box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    border-radius: var(--radius_btn);
    background: var(--primary_light);
    color: var(--primary);
}

.menu_icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
}

.menu_arrow {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    opacity: 0.45;
    transition: transform 0.2s, opacity 0.2s;
}

.menu_item:hover .menu_arrow {
    opacity: 1;
    transform: translate(1px, -1px);
}

.menu_text {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13px;
    line-height: 18px;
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
        flex-direction: row;
        align-items: stretch;
        gap: 8px;
        width: 100%;
    }

    .menu_item {
        flex: 1;
        min-width: 0;
        padding: 6px;
        gap: 8px;
    }

    .menu_icon {
        width: 16px;
        height: 16px;
    }

    .menu_icon_box {
        width: 26px;
        height: 26px;
    }

    .menu_text {
        font-size: 12px;
    }

    .menu_arrow {
        width: 13px;
        height: 13px;
    }

    .menu_item:hover {
        transform: none;
    }
}
</style>