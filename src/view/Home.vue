<template>
    <div class="home_page">
        <div v-if="codeTimeData.length" class="heatmap_section animate-fade-in">
            <div class="heatmap_header">
                <span class="heatmap_title">{{ codeTimeRange }}</span>
                <span class="heatmap_total">{{ formatTotalHours(codeTimeTotal) }} hours</span>
            </div>
            <div class="heatmap_grid">
                <div v-for="(row, y) in codeTimeData" :key="y" class="heatmap_row">
                    <div v-for="(day, x) in row" :key="`${x}-${y}`" class="heatmap_cell" :class="{ 'empty': !day.date }"
                        :style="{ background: getCodeTimeColor(day.hours), animationDelay: `${(y * codeTimeCols + x) * (1000 / codeTimeTotalCells)}ms` }"
                        :title="getCodeTimeCellTitle(day)">
                    </div>
                </div>
            </div>
            <div class="heatmap_legend">
                <span class="legend_label">Less</span>
                <div v-for="(color, index) in codeTimeLegendColors" :key="index" class="legend_cell"
                    :style="{ background: color }"></div>
                <span class="legend_label">More</span>
            </div>
        </div>

        <div v-if="contribData.length" class="heatmap_section animate-fade-in">
            <div class="heatmap_header">
                <span class="heatmap_title">{{ contribRange }}</span>
                <span v-if="stats.commits !== '-'" class="heatmap_total">{{ stats.commits }} contributions</span>
            </div>
            <div class="heatmap_grid">
                <div v-for="(row, y) in contribData" :key="y" class="heatmap_row">
                    <div v-for="(day, x) in row" :key="`${x}-${y}`" class="heatmap_cell" :class="{ 'empty': !day.date }"
                        :style="{ background: getContribColor(day.count), animationDelay: `${(y * cols + x) * (1000 / totalCells)}ms` }"
                        :title="getCellTitle(day)">
                    </div>
                </div>
            </div>
            <div class="heatmap_legend">
                <span class="legend_label">Less</span>
                <div v-for="(color, index) in contribLegendColors" :key="index" class="legend_cell"
                    :style="{ background: color }"></div>
                <span class="legend_label">More</span>
            </div>
        </div>
        <div v-if="statsLoaded" class="stats_section">
            <div v-for="(item, index) in statItems" :key="item.label" class="stat_card"
                :style="{ animationDelay: `${index * 0.15}s` }">
                <div class="stat_icon" :style="{ background: item.bgColor }">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="item.color" stroke-width="2">
                        <!-- 提交（Commit）：圆形节点 + 连接线，更符合 Git 提交记录风格 -->
                        <g v-if="item.icon === 'commits'">
                            <circle cx="12" cy="12" r="3" />
                            <line x1="12" y1="3" x2="12" y2="9" />
                            <line x1="12" y1="15" x2="12" y2="21" />
                            <line x1="3" y1="12" x2="9" y2="12" />
                            <line x1="15" y1="12" x2="21" y2="12" />
                        </g>

                        <!-- 仓库（Repos）：经典文件夹图标，代表代码仓库 -->
                        <g v-else-if="item.icon === 'repos'">
                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                            <line x1="12" y1="11" x2="12" y2="17" />
                            <polyline points="9 14 12 17 15 14" />
                        </g>

                        <!-- Star（收藏）：与 GitHub Star 图标风格一致 -->
                        <polygon v-else-if="item.icon === 'stars'" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />

                        <!-- 复刻（Forks）：分支结构，清晰表示代码分叉 -->
                        <g v-else-if="item.icon === 'forks'">
                            <line x1="12" y1="20" x2="12" y2="14" />
                            <line x1="4" y1="20" x2="4" y2="10" />
                            <line x1="20" y1="20" x2="20" y2="10" />
                            <circle cx="12" cy="21" r="1.5" />
                            <circle cx="4" cy="21" r="1.5" />
                            <circle cx="20" cy="21" r="1.5" />
                            <circle cx="4" cy="8" r="1.5" />
                            <circle cx="20" cy="8" r="1.5" />
                            <path d="M4 10v-2h16v2" />
                        </g>
                    </svg>
                </div>
                <div class="stat_info">
                    <span class="stat_num">{{ item.value }}</span>
                    <span class="stat_label">{{ item.label }}</span>
                </div>
            </div>
        </div>

        <div v-if="languageStats.length" class="language_section">
            <div v-for="(lang, index) in languageStats" :key="lang.name" class="language_bar_item"
                :style="{ animationDelay: `${index * 0.1}s` }">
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
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'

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

const contribData = ref([])
const languageStats = ref([])
const statsLoaded = ref(false)
const contribRange = ref('')

const codeTimeData = ref([])
const codeTimeRange = ref('')
const codeTimeTotal = ref(0)

const contribColors = [
    '#f0f4f8',
    'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
    'linear-gradient(135deg, #6ee7b7 0%, #34d399 100%)',
    'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
    'linear-gradient(135deg, #10b981 0%, #059669 100%)'
]

const codeTimeColors = [
    '#f0f4f8',
    'linear-gradient(135deg, #dbeafe 0%, #7dd3fc 100%)',
    'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)',
    'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
    'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
]

const cols = computed(() => {
    return contribData.value[0] ? contribData.value[0].length : 53
})

const totalCells = computed(() => {
    return cols.value * 7
})

const codeTimeCols = computed(() => {
    return codeTimeData.value[0] ? codeTimeData.value[0].length : 53
})

const codeTimeTotalCells = computed(() => {
    return codeTimeCols.value * 7
})

const maxPercent = computed(() => {
    if (languageStats.value.length === 0) return 0
    return Math.max(...languageStats.value.map(lang => lang.percent))
})

const statItems = computed(() => [
    { label: 'Commits', value: animatedStats.value.commits, icon: 'commits', color: '#09d4b6', bgColor: 'rgba(9, 212, 182, 0.1)' },
    { label: 'Repositories', value: animatedStats.value.repos, icon: 'repos', color: '#6366f1', bgColor: 'rgba(99, 102, 241, 0.1)' },
    { label: 'Stars', value: animatedStats.value.stars, icon: 'stars', color: '#fbbf24', bgColor: 'rgba(251, 191, 36, 0.1)' },
    { label: 'Forks', value: animatedStats.value.forks, icon: 'forks', color: '#3b82f6', bgColor: 'rgba(59, 130, 246, 0.1)' }
])

const contribLegendColors = computed(() => contribColors)
const codeTimeLegendColors = computed(() => codeTimeColors)

function animateNumber(target, key, endValue) {
    if (endValue === '-' || endValue === 0) {
        animatedStats.value[key] = endValue
        return
    }

    const startValue = 0
    const duration = 1000
    const startTime = performance.now()

    const update = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const currentValue = Math.round(startValue + (endValue - startValue) * easeOutQuart)
        animatedStats.value[key] = currentValue

        if (progress >= 1) return animatedStats.value[key] = endValue

        requestAnimationFrame(update)
    }

    requestAnimationFrame(update)
}

watch(() => ({ ...stats.value }), (newStats) => {
    if (newStats.commits === '-' || newStats.repos === '-' || newStats.stars === '-' || newStats.forks === '-') return
    if (statsLoaded.value) return

    statsLoaded.value = true

    setTimeout(() => {
        animateNumber(animatedStats.value, 'commits', parseInt(newStats.commits))
        animateNumber(animatedStats.value, 'repos', parseInt(newStats.repos))
        animateNumber(animatedStats.value, 'stars', parseInt(newStats.stars))
        animateNumber(animatedStats.value, 'forks', parseInt(newStats.forks))
    }, 100)
}, { deep: true })

onMounted(() => {
    loadData()
})

function getContribColor(value) {
    return contribColors[Math.min(value, 4)] || contribColors[0]
}

function getCodeTimeColor(hours) {
    if (hours === 0) return codeTimeColors[0]
    if (hours < 2) return codeTimeColors[1]
    if (hours < 4) return codeTimeColors[2]
    if (hours < 6) return codeTimeColors[3]
    return codeTimeColors[4]
}

function getCellTitle(day) {
    const dateStr = day.date || ''
    if (!day || day.count === 0) return dateStr
    return `${dateStr}: ${day.count} ${day.count === 1 ? 'contribution' : 'contributions'}`
}

function getCodeTimeCellTitle(day) {
    const dateStr = day.date || ''
    if (!day || day.hours === 0) return dateStr
    return `${dateStr}: ${day.hours.toFixed(1)} hours`
}

function formatTotalHours(total) {
    return total.toFixed(1)
}

function transformHeatmapData(days, valueKey) {
    const allDays = days.map(day => ({
        date: day.date,
        [valueKey]: day[valueKey]
    }))

    allDays.sort((a, b) => new Date(a.date) - new Date(b.date))

    const dateRange = allDays.length > 0
        ? `${allDays[0].date} - ${allDays[allDays.length - 1].date}`
        : ''

    const weeklyGrid = []
    for (let i = 0; i < allDays.length; i += 7) {
        weeklyGrid.push(allDays.slice(i, i + 7))
    }

    const grid = []
    for (let day = 0; day < 7; day++) {
        const row = []
        for (let week = 0; week < weeklyGrid.length; week++) {
            const dayData = weeklyGrid[week][day]
            row.push(dayData || { date: '', [valueKey]: 0 })
        }
        grid.push(row)
    }

    const total = allDays.reduce((sum, d) => sum + d[valueKey], 0)

    return {
        total,
        grid,
        dateRange
    }
}

function loadData() {
    const cachedData = window.__githubData__
    if (cachedData && cachedData.contribData && cachedData.languageStats) {
        contribData.value = cachedData.contribData
        languageStats.value = cachedData.languageStats
        stats.value = cachedData.stats
        contribRange.value = cachedData.contribRange

        if (cachedData.codeTimeData) {
            codeTimeData.value = cachedData.codeTimeData
            codeTimeRange.value = cachedData.codeTimeRange
            codeTimeTotal.value = cachedData.codeTimeTotal
        }

        return
    }

    fetchWakatimeData()

    fetch('https://worker.hugstars.top/api/github/HugStars/submit_record').then(res => res.json()).then(res => {
        if (res.code !== 0) return

        const result = transformContributionData(res.data.contributionsCollection.contributionCalendar.weeks)
        contribData.value = result.grid
        contribRange.value = result.dateRange

        saveCache()
    }).catch(err => console.log(err))

    fetch('https://worker.hugstars.top/api/github/HugStars/code_detail').then(res => res.json()).then(res => {
        if (res.code !== 0) return

        const repos = res.data.repositories.nodes || []
        let totalCommits = 0
        let totalStars = 0
        let totalForks = 0
        const langMap = {}

        repos.forEach(repo => {
            totalCommits += repo.defaultBranchRef.target.history.totalCount
            totalStars += repo.stargazerCount
            totalForks += repo.forkCount


            const languages = repo.languages?.edges || []
            languages.forEach(edge => {
                const langName = edge.node.name
                const size = edge.size
                if (!langMap[langName]) {
                    langMap[langName] = { size: 0, color: edge.node.color }
                }
                langMap[langName].size += size
            })
        })

        const totalSize = Object.values(langMap).reduce((sum, lang) => sum + lang.size, 0)

        languageStats.value = Object.entries(langMap).map(([name, data]) => ({
            name,
            size: data.size,
            color: data.color,
            percent: totalSize > 0 ? Math.round((data.size / totalSize) * 100) : 0
        })).sort((a, b) => b.size - a.size).slice(0, 8)

        stats.value = {
            repos: repos.length,
            commits: totalCommits,
            stars: totalStars,
            forks: totalForks
        }

        saveCache()
    }).catch(err => console.log(err))
}

function fetchWakatimeData() {
    fetch('https://worker.hugstars.top/proxy?proxyUrl=https://wakatime.com/api/v1/users/@HugStars/insights/days/public')
        .then(res => res.json())
        .then(res => {
            if (!res.data || !res.data.days) return

            const allDays = res.data.days.map(day => ({
                date: day.date,
                hours: Math.round((day.total / 3600) * 10) / 10
            }))

            allDays.sort((a, b) => new Date(a.date) - new Date(b.date))

            codeTimeRange.value = allDays.length > 0
                ? `${allDays[0].date} - ${allDays[allDays.length - 1].date}`
                : ''

            const weeklyGrid = []
            for (let i = 0; i < allDays.length; i += 7) {
                weeklyGrid.push(allDays.slice(i, i + 7))
            }

            const grid = []
            for (let day = 0; day < 7; day++) {
                const row = []
                for (let week = 0; week < weeklyGrid.length; week++) {
                    const dayData = weeklyGrid[week][day]
                    row.push(dayData || { date: '', hours: 0 })
                }
                grid.push(row)
            }

            codeTimeData.value = grid
            codeTimeTotal.value = allDays.reduce((sum, d) => sum + d.hours, 0)

            saveCache()
        })
        .catch(err => console.log(err))
}

function transformContributionData(weeks) {
    const allDays = []
    weeks.forEach(week => {
        week.contributionDays.forEach(day => {
            allDays.push({
                date: day.date,
                count: day.contributionCount
            })
        })
    })

    allDays.sort((a, b) => new Date(a.date) - new Date(b.date))

    const dateRange = allDays.length > 0
        ? `${allDays[0].date} - ${allDays[allDays.length - 1].date}`
        : ''

    const weeklyGrid = []
    for (let i = 0; i < allDays.length; i += 7) {
        weeklyGrid.push(allDays.slice(i, i + 7))
    }

    const grid = []
    for (let day = 0; day < 7; day++) {
        const row = []
        for (let week = 0; week < weeklyGrid.length; week++) {
            const dayData = weeklyGrid[week][day]
            row.push(dayData || { date: '', count: 0 })
        }
        grid.push(row)
    }

    const total = allDays.reduce((sum, d) => sum + d.count, 0)

    return { total, grid, dateRange }
}

function saveCache() {
    window.__githubData__ = {
        contribData: contribData.value,
        languageStats: languageStats.value,
        stats: stats.value,
        contribRange: contribRange.value,
        codeTimeData: codeTimeData.value,
        codeTimeRange: codeTimeRange.value,
        codeTimeTotal: codeTimeTotal.value,
        animated: statsLoaded.value
    }
}
</script>

<style scoped>
.home_page {
    max-width: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.heatmap_section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #ffffff;
    padding: 16px;
    border-radius: var(--radius_card);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    animation: slideUpFadeIn 0.5s ease;
}

.slide-down-enter-active {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-down-enter-from {
    opacity: 0;
    transform: translateY(-20px);
    max-height: 0;
    padding: 0 16px;
    margin-bottom: 0;
}

.slide-down-enter-to {
    opacity: 1;
    transform: translateY(0);
    max-height: 200px;
    padding: 16px;
}

@keyframes slideUpFadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.heatmap_header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 4px;
}

.heatmap_title {
    font-size: 13px;
    color: var(--text_light);
    font-weight: 500;
}

.heatmap_total {
    font-size: 13px;
    color: var(--text_secondary);
    font-weight: 500;
}

.heatmap_grid {
    display: flex;
    flex-direction: column;
    gap: 3px;
}

.heatmap_row {
    display: flex;
    gap: 3px;
}

.heatmap_cell {
    flex: 1;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    opacity: 0;
    animation: fadeIn 0.15s ease forwards;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    cursor: pointer;
}

.heatmap_cell.empty {
    background: none !important;
    pointer-events: none;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: scale(0);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

.heatmap_legend {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    padding: 0 4px;
}

.legend_label {
    font-size: 11px;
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
    padding: 16px;
    background: var(--bg_card);
    border-radius: var(--radius_card);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    transition: all 0.25s ease;
    opacity: 0;
    transform: translateY(20px);
    animation: statCardIn 0.4s ease forwards;
}

@keyframes statCardIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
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
    flex-direction: column;
    gap: 2px;
}

.stat_num {
    font-size: 20px;
    font-weight: 700;
    color: var(--text_main);
}

.stat_label {
    font-size: 12px;
    color: var(--text_light);
}

.language_section {
    background: var(--bg_card);
    border-radius: var(--radius_card);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    padding: 16px;
    animation: slideUpFadeIn 0.5s ease;
}

.language_bar_item {
    margin-bottom: 14px;
    opacity: 0;
    transform: translateY(10px);
    animation: langItemIn 0.3s ease forwards;
}

@keyframes langItemIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.language_bar_item:last-child {
    margin-bottom: 0;
}

.language_bar_header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
}

.language_color {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
}

.language_name {
    font-size: 12px;
    color: var(--text_main);
    font-weight: 500;
    flex: 1;
}

.language_percent {
    font-size: 13px;
    color: var(--text_secondary);
    font-weight: 600;
    min-width: 40px;
    text-align: right;
}

.language_bar_bg {
    height: 4px;
    background: #f0f4f8;
    border-radius: 2px;
    overflow: hidden;
}

.language_bar {
    height: 100%;
    border-radius: 4px;
    transition: width 0.8s ease;
}

@media screen and (max-width: 768px) {
    .heatmap_row {
        gap: 1px;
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