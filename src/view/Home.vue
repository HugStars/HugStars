<template>
    <div class="home_page">
        <div v-if="codeTimeLoading || codeTimeLoaded" class="heatmap_section card">
            <div class="heatmap_header">
                <template v-if="codeTimeLoaded">
                    <span class="heatmap_title">{{ HEATMAP_RANGE }}</span>
                    <span class="heatmap_total">{{ codeTimeTotal.toFixed(1) }} hours</span>
                </template>
                <div v-else class="skeleton_block skeleton_heatmap_title"></div>
            </div>
            <div ref="codeTimeScroll" class="heatmap_scroll"
                @pointerover="showHeatmapTooltip($event, 'codeTime')"
                @pointerdown="showHeatmapTooltip($event, 'codeTime')"
                @pointerleave="handleHeatmapPointerLeave"
                @touchmove.passive="handleHeatmapTouchMove($event, 'codeTime')"
                @scroll="handleHeatmapScroll">
                <div class="heatmap_grid" :class="{ skeleton_heatmap_grid: !codeTimeLoaded, revealed: codeTimeRevealed }">
                    <div v-for="(row, y) in codeTimeData" :key="y" class="heatmap_row"
                        :style="{ '--row-delay': `${y * 80}ms` }">
                        <div v-for="(day, x) in row" :key="`${x}-${y}`" class="heatmap_cell"
                            :class="{ empty: codeTimeLoaded && !day.date }"
                            :data-title="codeTimeLoaded ? getCodeTimeCellTitle(day) : ''">
                            <span v-if="codeTimeLoaded" class="heatmap_dot"
                                :style="{ background: day.date ? getCodeTimeColor(day.hours) : 'var(--bg_card)' }">
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="heatmap_legend">
                <span class="heatmap_info" :class="{ show: tooltip.visible && tooltip.source === 'codeTime' }">
                    {{ tooltip.source === 'codeTime' ? tooltip.text : '' }}
                </span>
                <template v-if="codeTimeLoaded">
                    <span class="legend_label">Less</span>
                    <div v-for="(color, index) in codeTimeColors" :key="index" class="legend_cell"
                        :style="{ background: color }"></div>
                    <span class="legend_label">More</span>
                </template>
                <div v-else class="skeleton_block skeleton_heatmap_legend"></div>
            </div>
        </div>

        <div v-if="contribLoading || contribLoaded" class="heatmap_section card">
            <div class="heatmap_header">
                <template v-if="contribLoaded">
                    <span class="heatmap_title">{{ HEATMAP_RANGE }}</span>
                    <span v-if="stats.commits !== '-'" class="heatmap_total">{{ stats.commits }} contributions</span>
                </template>
                <div v-else class="skeleton_block skeleton_heatmap_title"></div>
            </div>
            <div ref="contribScroll" class="heatmap_scroll"
                @pointerover="showHeatmapTooltip($event, 'contrib')"
                @pointerdown="showHeatmapTooltip($event, 'contrib')"
                @pointerleave="handleHeatmapPointerLeave"
                @touchmove.passive="handleHeatmapTouchMove($event, 'contrib')"
                @scroll="handleHeatmapScroll">
                <div class="heatmap_grid" :class="{ skeleton_heatmap_grid: !contribLoaded, revealed: contribRevealed }">
                    <div v-for="(row, y) in contribData" :key="y" class="heatmap_row"
                        :style="{ '--row-delay': `${y * 80}ms` }">
                        <div v-for="(day, x) in row" :key="`${x}-${y}`" class="heatmap_cell"
                            :class="{ empty: contribLoaded && !day.date }"
                            :data-title="contribLoaded ? getCellTitle(day) : ''">
                            <span v-if="contribLoaded" class="heatmap_dot"
                                :style="{ background: day.date ? getContribColor(day.count) : 'var(--bg_card)' }">
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="heatmap_legend">
                <span class="heatmap_info" :class="{ show: tooltip.visible && tooltip.source === 'contrib' }">
                    {{ tooltip.source === 'contrib' ? tooltip.text : '' }}
                </span>
                <template v-if="contribLoaded">
                    <span class="legend_label">Less</span>
                    <div v-for="(color, index) in contribColors" :key="index" class="legend_cell"
                        :style="{ background: color }"></div>
                    <span class="legend_label">More</span>
                </template>
                <div v-else class="skeleton_block skeleton_heatmap_legend"></div>
            </div>
        </div>

        <div v-if="statsLoading || statsLoaded" class="stats_section">
            <template v-if="statsLoaded">
                <div v-for="item in statItems" :key="item.label" class="stat_card card">
                    <div class="stat_icon" :style="{ background: item.bgColor }">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="item.color"
                            stroke-width="2">
                            <g v-if="item.icon === 'commits'">
                                <circle cx="12" cy="12" r="4" />
                                <line x1="3" y1="12" x2="9" y2="12" />
                                <line x1="15" y1="12" x2="21" y2="12" />
                            </g>
                            <g v-else-if="item.icon === 'repos'">
                                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                <line x1="12" y1="11" x2="12" y2="17" />
                                <polyline points="9 14 12 17 15 14" />
                            </g>
                            <polygon v-else-if="item.icon === 'stars'"
                                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            <g v-else-if="item.icon === 'forks'" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="6" cy="5" r="2" />
                                <circle cx="18" cy="5" r="2" />
                                <circle cx="12" cy="19" r="2" />
                                <path d="M6 7v2c0 2.2 1.8 4 4 4h4c2.2 0 4-1.8 4-4V7" />
                                <path d="M12 13v4" />
                            </g>
                        </svg>
                    </div>
                    <div class="stat_info">
                        <span class="stat_num">{{ item.value }}</span>
                        <span class="stat_label">{{ item.label }}</span>
                    </div>
                </div>
            </template>
            <template v-else>
                <div v-for="n in 4" :key="n" class="stat_card card">
                    <div class="skeleton_block skeleton_stat_icon"></div>
                    <div class="skeleton_block skeleton_stat_text"></div>
                </div>
            </template>
        </div>

        <div v-if="languagesLoading || languagesLoaded" class="language_section card">
            <div v-for="(lang, index) in languageRows" :key="index" class="language_bar_item language_row">
                <template v-if="lang">
                    <div class="language_bar_header">
                        <div class="language_color" :style="{ backgroundColor: lang.color }"></div>
                        <span class="language_name">{{ lang.name }}</span>
                        <span class="language_percent">{{ lang.percent }}%</span>
                    </div>
                    <div class="language_bar_bg">
                        <div class="language_bar"
                            :style="{ width: (lang.percent / maxPercent * 100) + '%', backgroundColor: lang.color }">
                        </div>
                    </div>
                </template>
                <div class="language_skeleton_overlay" :class="{ is_hidden: languagesLoaded }"
                    :style="{ transitionDelay: `${index * 90}ms` }">
                    <div class="language_bar_header">
                        <div class="language_color skeleton_lang_dot"></div>
                        <span class="language_name skeleton_lang_name"></span>
                        <span class="language_percent skeleton_lang_percent"></span>
                    </div>
                    <div class="language_bar_bg">
                        <div class="language_bar skeleton_lang_track"></div>
                    </div>
                </div>
            </div>
        </div>

        <Teleport to="body">
            <div ref="tooltipRef" v-if="tooltip.visible" class="heatmap_tooltip"
                :style="{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }">
                {{ tooltip.text }}
            </div>
        </Teleport>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, onActivated, onDeactivated, computed, watch, nextTick } from 'vue'
import { usePageTheme } from '@/use/theme'

const GITHUB_USER = 'HugStars'
const API_BASE = 'https://worker.hugstars.top'

// 格式化本地日期，避免 UTC 时区导致日期偏移
function formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

function addDays(date, days) {
    const result = new Date(date)
    result.setDate(result.getDate() + days)
    return result
}

const HEATMAP_WEEKS = 53
const TODAY = new Date()
const TODAY_STR = formatDate(TODAY)
const CURRENT_WEEK_START = addDays(TODAY, -TODAY.getDay())
const HEATMAP_START = addDays(CURRENT_WEEK_START, -(HEATMAP_WEEKS - 1) * 7)
const HEATMAP_START_STR = formatDate(HEATMAP_START)
const HEATMAP_RANGE = `${HEATMAP_START_STR} - ${TODAY_STR}`

// 7 行 × 53 列的固定日期网格，第一行周日
const HEATMAP_DATES = Array.from({ length: 7 }, (_, row) => {
    return Array.from({ length: HEATMAP_WEEKS }, (_, col) => {
        return formatDate(addDays(HEATMAP_START, col * 7 + row))
    })
})

const stats = ref({
    commits: '-',
    repos: '-',
    stars: '-',
    forks: '-'
})

const animatedStats = ref({
    commits: 0,
    repos: 0,
    stars: 0,
    forks: 0
})

// 请求前就用固定日期生成占位网格，骨架和真实格子共用同一批节点
function createEmptyHeatmap(valueKey) {
    return HEATMAP_DATES.map(row => row.map(date => ({ date, [valueKey]: 0 })))
}

const contribData = ref(createEmptyHeatmap('count'))
const codeTimeData = ref(createEmptyHeatmap('hours'))
const codeTimeTotal = ref(0)
const languageStats = ref([])
const statsLoaded = ref(false)
const codeTimeLoaded = ref(false)
const contribLoaded = ref(false)
const languagesLoaded = ref(false)
const codeTimeRevealed = ref(false)
const contribRevealed = ref(false)

const codeTimeLoading = ref(true)
const contribLoading = ref(true)
const statsLoading = ref(true)
const languagesLoading = ref(true)

const codeTimeScroll = ref(null)
const contribScroll = ref(null)
const tooltipRef = ref(null)
const tooltip = ref({ visible: false, text: '', source: '', x: 0, y: 0 })
let tooltipTimer = null
let statsTimer = null
let statsAnimationToken = 0
let lastTouchMoveTime = 0

const { theme } = usePageTheme()

const LIGHT_CONTRIB_COLORS = [
    '#f0f4f8',
    'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
    'linear-gradient(135deg, #6ee7b7 0%, #34d399 100%)',
    'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
    'linear-gradient(135deg, #10b981 0%, #059669 100%)'
]

const DARK_CONTRIB_COLORS = [
    '#252b2b',
    'linear-gradient(135deg, #14532d 0%, #166534 100%)',
    'linear-gradient(135deg, #166534 0%, #15803d 100%)',
    'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
    'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)'
]

const LIGHT_CODE_TIME_COLORS = [
    '#f0f4f8',
    'linear-gradient(135deg, #dbeafe 0%, #7dd3fc 100%)',
    'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)',
    'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
    'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
]

const DARK_CODE_TIME_COLORS = [
    '#252a30',
    'linear-gradient(135deg, #0c4a6e 0%, #075985 100%)',
    'linear-gradient(135deg, #075985 0%, #0284c7 100%)',
    'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
    'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)'
]

const contribColors = computed(() => theme.value === 'dark' ? DARK_CONTRIB_COLORS : LIGHT_CONTRIB_COLORS)
const codeTimeColors = computed(() => theme.value === 'dark' ? DARK_CODE_TIME_COLORS : LIGHT_CODE_TIME_COLORS)

const maxPercent = computed(() => {
    return Math.max(1, ...languageStats.value.map(lang => lang.percent))
})

// 始终保留 8 行，数据没回来时由骨架层占位
const languageRows = computed(() => {
    return Array.from({ length: 8 }, (_, index) => languageStats.value[index] || null)
})

const statItems = computed(() => [
    {
        label: 'Commits',
        value: animatedStats.value.commits,
        icon: 'commits',
        color: '#09d4b6',
        bgColor: 'rgba(9, 212, 182, 0.1)'
    },
    {
        label: 'Repositories',
        value: animatedStats.value.repos,
        icon: 'repos',
        color: '#6366f1',
        bgColor: 'rgba(99, 102, 241, 0.1)'
    },
    {
        label: 'Stars',
        value: animatedStats.value.stars,
        icon: 'stars',
        color: '#fbbf24',
        bgColor: 'rgba(251, 191, 36, 0.1)'
    },
    {
        label: 'Forks',
        value: animatedStats.value.forks,
        icon: 'forks',
        color: '#3b82f6',
        bgColor: 'rgba(59, 130, 246, 0.1)'
    }
])

// 停止数字滚动并直接落到最终值
function settleStats() {
    clearTimeout(statsTimer)
    statsAnimationToken += 1
    if (!statsLoaded.value) return

    animatedStats.value = {
        commits: parseInt(stats.value.commits),
        repos: parseInt(stats.value.repos),
        stars: parseInt(stats.value.stars),
        forks: parseInt(stats.value.forks)
    }
}

// 数字从 0 滚动到目标值
function animateNumber(key, endValue, token) {
    if (token !== statsAnimationToken) return
    if (!Number.isFinite(endValue)) return
    if (endValue === 0) {
        animatedStats.value[key] = 0
        return
    }

    const duration = 1000
    const startTime = performance.now()

    const update = (currentTime) => {
        if (token !== statsAnimationToken) return

        const progress = Math.min((currentTime - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 4)
        animatedStats.value[key] = Math.round(endValue * eased)

        if (progress < 1) {
            requestAnimationFrame(update)
        } else {
            animatedStats.value[key] = endValue
        }
    }

    requestAnimationFrame(update)
}

// 重置并重播统计数字动画
function playStatsAnimation(delay = 100) {
    if (!statsLoaded.value) return

    clearTimeout(statsTimer)
    statsAnimationToken += 1
    const token = statsAnimationToken
    const values = {
        commits: parseInt(stats.value.commits),
        repos: parseInt(stats.value.repos),
        stars: parseInt(stats.value.stars),
        forks: parseInt(stats.value.forks)
    }

    animatedStats.value = { commits: 0, repos: 0, stars: 0, forks: 0 }

    statsTimer = setTimeout(() => {
        animateNumber('commits', values.commits, token)
        animateNumber('repos', values.repos, token)
        animateNumber('stars', values.stars, token)
        animateNumber('forks', values.forks, token)
    }, delay)
}

watch(stats, (value) => {
    if (statsLoaded.value) return
    if (Object.values(value).some(item => item === '-' || item == null)) return

    statsLoaded.value = true
    playStatsAnimation(100)
})

// 把接口数据填入固定日期网格，未来日期保持空白
function buildHeatmapGrid(values, valueKey) {
    return HEATMAP_DATES.map(row => row.map(date => {
        if (date > TODAY_STR) return { date: '', [valueKey]: 0 }
        return { date, [valueKey]: values.get(date) || 0 }
    }))
}

// 数据渲染后把热力图默认滚到最新一周
function scrollHeatmapToEnd() {
    nextTick(() => {
        for (const scroller of [codeTimeScroll.value, contribScroll.value]) {
            if (scroller) scroller.scrollLeft = scroller.scrollWidth
        }
    })
}

function handleResize() {
    scrollHeatmapToEnd()
    hideHeatmapTooltip()
}

// 在卡片底部图例行或浮层展示格子信息
function setHeatmapInfo(cell, source, pointerType) {
    const text = cell?.dataset.title
    if (!text) return

    clearTimeout(tooltipTimer)
    const isMobile = window.matchMedia('(max-width: 768px)').matches

    if (isMobile) {
        tooltip.value = { visible: true, text, source, x: 0, y: 0 }
    } else {
        const rect = cell.getBoundingClientRect()
        tooltip.value = {
            visible: true,
            text,
            source,
            x: rect.left + rect.width / 2,
            y: rect.top - 8
        }

        nextTick(() => {
            const el = tooltipRef.value
            if (!el) return

            const gap = 20
            const tipRect = el.getBoundingClientRect()
            const minX = gap + tipRect.width / 2
            const maxX = window.innerWidth - gap - tipRect.width / 2
            const x = maxX >= minX
                ? Math.min(Math.max(tooltip.value.x, minX), maxX)
                : window.innerWidth / 2
            const y = Math.max(tooltip.value.y, gap + tipRect.height)

            tooltip.value = { ...tooltip.value, x, y }
        })
    }

    if (pointerType !== 'mouse') {
        tooltipTimer = setTimeout(hideHeatmapTooltip, 3000)
    }
}

function showHeatmapTooltip(event, source) {
    const cell = event.target.closest('.heatmap_cell')
    if (cell) setHeatmapInfo(cell, source, event.pointerType)
}

// 移动端手指滑过格子时切换信息，节流避免频繁更新
function handleHeatmapTouchMove(event, source) {
    const touch = event.touches[0]
    if (!touch) return

    const now = performance.now()
    if (now - lastTouchMoveTime < 60) return
    lastTouchMoveTime = now

    const cell = document.elementFromPoint(touch.clientX, touch.clientY)?.closest('.heatmap_cell')
    if (!cell || !event.currentTarget.contains(cell)) return

    setHeatmapInfo(cell, source, 'touch')
}

function handleHeatmapScroll() {
    if (window.matchMedia('(max-width: 768px)').matches) return
    hideHeatmapTooltip()
}

function hideHeatmapTooltip() {
    clearTimeout(tooltipTimer)
    tooltip.value.visible = false
}

function handleHeatmapPointerLeave(event) {
    if (event.pointerType === 'touch') return
    hideHeatmapTooltip()
}

async function fetchWakatimeData() {
    try {
        const res = await fetch(
            `${API_BASE}/proxy?proxyUrl=https://wakatime.com/api/v1/users/@HugStars/insights/days/public`
        )
        const data = await res.json()
        if (!data?.data?.days) return

        const days = data.data.days
            .map(day => ({ date: day.date, hours: Math.round((day.total / 3600) * 10) / 10 }))

        const values = new Map(days.map(day => [day.date, day.hours]))
        codeTimeData.value = buildHeatmapGrid(values, 'hours')
        codeTimeTotal.value = days
            .filter(day => day.date >= HEATMAP_START_STR && day.date <= TODAY_STR)
            .reduce((sum, day) => sum + day.hours, 0)
        codeTimeLoaded.value = true
        requestAnimationFrame(() => {
            codeTimeRevealed.value = true
        })
    } catch (error) {
        console.log(error)
    } finally {
        codeTimeLoading.value = false
        scrollHeatmapToEnd()
    }
}

async function fetchContributionData() {
    try {
        const res = await fetch(`${API_BASE}/api/github/${GITHUB_USER}/submit_record`)
        const data = await res.json()
        if (data.code !== 0) return

        const weeks = data.data.contributionsCollection.contributionCalendar.weeks
        const days = []
        weeks.forEach(week => {
            week.contributionDays.forEach(day => {
                days.push({ date: day.date, count: day.contributionCount })
            })
        })

        const values = new Map(days.map(day => [day.date, day.count]))
        contribData.value = buildHeatmapGrid(values, 'count')
        contribLoaded.value = true
        requestAnimationFrame(() => {
            contribRevealed.value = true
        })
    } catch (error) {
        console.log(error)
    } finally {
        contribLoading.value = false
        scrollHeatmapToEnd()
    }
}

async function fetchSummary() {
    try {
        const res = await fetch(`${API_BASE}/api/github/${GITHUB_USER}/summary`)
        const data = await res.json()
        const summary = data?.data ?? data
        if (
            summary?.commits == null ||
            summary.repositories == null ||
            summary.stars == null ||
            summary.forks == null
        ) return

        stats.value = {
            commits: summary.commits,
            repos: summary.repositories,
            stars: summary.stars,
            forks: summary.forks
        }
    } catch (error) {
        console.log(error)
    } finally {
        statsLoading.value = false
    }
}

async function fetchLanguages() {
    try {
        const res = await fetch(`${API_BASE}/api/github/${GITHUB_USER}/languages`)
        const data = await res.json()
        const payload = data?.data ?? data
        if (!Array.isArray(payload?.languages)) return

        languageStats.value = payload.languages.slice(0, 8)
        languagesLoaded.value = true
    } catch (error) {
        console.log(error)
    } finally {
        languagesLoading.value = false
    }
}

// 四个接口互不依赖，同时发起
function loadData() {
    fetchWakatimeData()
    fetchContributionData()
    fetchSummary()
    fetchLanguages()
}

onMounted(() => {
    loadData()
    scrollHeatmapToEnd()
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', hideHeatmapTooltip, { passive: true })
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('scroll', hideHeatmapTooltip)
    clearTimeout(tooltipTimer)
    clearTimeout(statsTimer)
})

onActivated(() => {
    scrollHeatmapToEnd()
    settleStats()
})

onDeactivated(() => {
    hideHeatmapTooltip()
    settleStats()
})

function getContribColor(value) {
    const colors = contribColors.value
    return colors[Math.min(value, colors.length - 1)] || colors[0]
}

function getCodeTimeColor(hours) {
    const colors = codeTimeColors.value
    if (hours === 0) return colors[0]
    if (hours < 2) return colors[1]
    if (hours < 4) return colors[2]
    if (hours < 6) return colors[3]
    return colors[4]
}

function getCellTitle(day) {
    if (!day || !day.count) return day?.date || ''
    return `${day.date}: ${day.count} ${day.count === 1 ? 'contribution' : 'contributions'}`
}

function getCodeTimeCellTitle(day) {
    if (!day || !day.hours) return day?.date || ''
    return `${day.date}: ${day.hours.toFixed(1)} hours`
}
</script>

<style scoped>
.home_page {
    max-width: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.skeleton_block {
    border-radius: 6px;
    background: linear-gradient(
        90deg,
        var(--bg_skeleton) 25%,
        var(--bg_skeleton_shine) 37%,
        var(--bg_skeleton) 63%
    );
    background-size: 400% 100%;
    animation: skeletonShimmer 1.4s ease infinite;
}

.skeleton_heatmap_title {
    width: 140px;
    height: 16px;
}

.skeleton_heatmap_legend {
    width: 80px;
    height: 13px;
}

.skeleton_heatmap_grid {
    animation: skeletonPulse 1.4s ease-in-out infinite;
}

.skeleton_stat_icon {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    flex-shrink: 0;
}

.skeleton_stat_text {
    width: 70px;
    height: 40px;
}

.skeleton_lang_dot {
    background: var(--bg_skeleton);
}

.skeleton_lang_name,
.skeleton_lang_percent {
    border-radius: 4px;
    background: var(--bg_skeleton);
}

.language_name.skeleton_lang_name,
.language_percent.skeleton_lang_percent {
    height: 16px;
}

.skeleton_lang_track {
    width: 100%;
    background: var(--bg_skeleton);
}

@keyframes skeletonShimmer {
    from {
        background-position: 100% 50%;
    }

    to {
        background-position: 0 50%;
    }
}

@keyframes skeletonPulse {
    0%,
    100% {
        opacity: 0.5;
    }

    50% {
        opacity: 1;
    }
}

/* 卡片跟随页面 enter 类依次入场，路由切回时由 CSS 重播 */
.home_page.page-enter-active > .heatmap_section,
.home_page.page-enter-active > .stats_section,
.home_page.page-enter-active > .language_section {
    animation: cardEnter 0.45s ease both;
    will-change: transform, opacity;
}

.home_page.page-enter-active > .heatmap_section:nth-child(1) {
    animation-delay: 0ms;
}

.home_page.page-enter-active > .heatmap_section:nth-child(2) {
    animation-delay: 80ms;
}

.home_page.page-enter-active > .stats_section {
    animation-delay: 160ms;
}

.home_page.page-enter-active > .language_section {
    animation-delay: 240ms;
}

.heatmap_section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
}

.heatmap_header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 16px;
    padding: 0 4px;
}

.heatmap_title,
.heatmap_total {
    font-size: 13px;
    line-height: 16px;
    white-space: nowrap;
}

.heatmap_title {
    min-width: 0;
    overflow: hidden;
    color: var(--text_light);
    font-weight: 500;
    text-overflow: ellipsis;
}

.heatmap_total {
    flex-shrink: 0;
    color: var(--text_secondary);
    font-weight: 500;
}

.heatmap_scroll {
    overflow-x: auto;
    overflow-y: hidden;
    padding-bottom: 2px;
    scrollbar-width: none;
}

.heatmap_grid {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 600px;
}

.heatmap_row {
    display: flex;
    gap: 3px;
}

.heatmap_cell {
    position: relative;
    flex: 1;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    background: var(--bg_skeleton);
}

.heatmap_dot {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    opacity: 0;
    transform: scale(0.2);
    transition: opacity 0.2s ease, transform 0.2s ease;
    transition-delay: var(--row-delay, 0ms);
}

.heatmap_grid.revealed .heatmap_dot {
    opacity: 1;
    transform: scale(1);
}

.heatmap_cell.empty {
    pointer-events: none;
}

.heatmap_tooltip {
    position: fixed;
    z-index: 2000;
    max-width: min(240px, calc(100vw - 40px));
    padding: 6px 10px;
    border-radius: 6px;
    background: var(--tooltip_bg);
    color: var(--tooltip_text);
    font-size: 12px;
    line-height: 1.4;
    text-align: center;
    white-space: normal;
    pointer-events: none;
    transform: translate(-50%, -100%);
    box-shadow: var(--tooltip_shadow);
}

.heatmap_legend {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    height: 13px;
    padding: 0 4px;
}

.heatmap_info {
    display: none;
    min-width: 0;
    margin-right: auto;
    overflow: hidden;
    color: var(--text_light);
    font-size: 11px;
    line-height: 13px;
    text-overflow: ellipsis;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 0.2s ease;
}

.heatmap_info.show {
    opacity: 1;
}

.legend_label {
    font-size: 11px;
    line-height: 13px;
    color: var(--text_light);
}

.legend_cell {
    width: 8px;
    height: 8px;
    border-radius: 50%;
}

.stats_section {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
}

.stat_card {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 74px;
    padding: 16px;
}

.stat_icon {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    flex-shrink: 0;
}

.stat_info {
    display: flex;
    flex: 1;
    min-width: 0;
    flex-direction: column;
    gap: 2px;
}

.stat_num {
    font-size: 20px;
    font-weight: 700;
    line-height: 24px;
    color: var(--text_main);
    font-variant-numeric: tabular-nums;
}

.stat_label {
    font-size: 12px;
    line-height: 14px;
    color: var(--text_light);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.language_section {
    padding: 16px;
}

.language_bar_item {
    margin-bottom: 14px;
}

.language_bar_item:last-child {
    margin-bottom: 0;
}

.language_row {
    position: relative;
    height: 26px;
}

.language_skeleton_overlay {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: var(--bg_card);
    pointer-events: none;
    opacity: 1;
    transition: opacity 0.3s ease;
}

.language_skeleton_overlay.is_hidden {
    opacity: 0;
}

.language_bar_header {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 16px;
    margin-bottom: 6px;
}

.language_color {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
}

.language_name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    font-size: 12px;
    color: var(--text_main);
    font-weight: 500;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.language_percent {
    font-size: 13px;
    color: var(--text_secondary);
    font-weight: 600;
    min-width: 40px;
    text-align: right;
    white-space: nowrap;
}

.language_bar_bg {
    height: 4px;
    background: var(--bg_track);
    border-radius: 2px;
    overflow: hidden;
}

.language_bar {
    height: 100%;
    border-radius: 4px;
    transition: width 0.8s ease;
}

@keyframes cardEnter {
    from {
        opacity: 0;
        transform: translateY(12px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media screen and (max-width: 768px) {
    .heatmap_row {
        gap: 1px;
    }

    .heatmap_info {
        display: block;
        max-width: 55%;
    }

    .heatmap_tooltip {
        display: none;
    }

    .legend_cell {
        width: 5px;
        height: 5px;
    }

    .heatmap_section {
        padding: 12px;
        min-height: 120px;
    }

    .stats_section {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }

    .stat_card {
        height: 70px;
        padding: 14px;
    }

    .stat_icon {
        width: 36px;
        height: 36px;
    }

    .stat_num {
        font-size: 18px;
    }
}
</style>