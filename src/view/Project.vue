<template>
    <div class="project_page">
        <div class="project_grid">
            <article v-for="(project, index) in projectList" :key="project.name" class="project_card card"
                :style="{ animationDelay: `${index * 0.1}s` }">
                <div class="card_header">
                    <div class="card_icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                        </svg>
                    </div>
                    <div class="card_heading">
                        <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer"
                            class="project_name">
                            {{ project.name }}
                            <svg class="external_icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2">
                                <path d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
                                <path d="M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                        <span v-else class="project_name">{{ project.name }}</span>

                        <div class="card_meta">
                            <span class="project_tag">{{ project.subtitle }}</span>
                            <span v-if="project.npm && downloads[project.npm]" class="project_downloads">
                                Downloads {{ formatCount(downloads[project.npm]) }}
                            </span>
                        </div>
                    </div>
                </div>

                <p class="project_desc">{{ project.info || '暂无简介' }}</p>

                <div class="card_actions">
                    <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer"
                        class="action_btn primary">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                    </a>

                    <a v-if="project.npm" :href="`https://www.npmjs.com/package/${project.npm}`" target="_blank"
                        rel="noopener noreferrer" class="action_btn npm">
                        npm
                    </a>

                    <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer"
                        class="action_btn secondary">
                        访问
                    </a>

                    <span v-if="!project.github && !project.npm" class="action_btn disabled">暂未开源</span>
                </div>
            </article>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { projectList } from '@/data/projects.js'
import { formatCount } from '@/use/format'

const NPM_CACHE_TTL = 60 * 60 * 1000

// 格式化本地日期，作为下载量统计的结束日期
function formatDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

const TODAY = formatDate(new Date())
const downloads = ref({})

/**
 * 读取 npm 下载量缓存
 * @param {string} key 缓存键
 * @returns {number|null} 缓存值
 */
function readDownloadsCache(key) {
    try {
        const cached = JSON.parse(localStorage.getItem(key) || 'null')
        if (!cached || Date.now() - cached.time > NPM_CACHE_TTL) return null
        return Number.isFinite(cached.value) ? cached.value : null
    } catch {
        return null
    }
}

// 并行拉取所有 npm 包从指定日期到今天的总下载量
async function loadNpmDownloads() {
    const packages = projectList.filter(project => project.npm && project.npmSince)

    await Promise.all(packages.map(async project => {
        const name = project.npm
        const range = `${project.npmSince}:${TODAY}`
        const cacheKey = `npm_downloads:${range}:${name}`
        const cached = readDownloadsCache(cacheKey)

        if (cached !== null) {
            downloads.value[name] = cached
            return
        }

        try {
            const response = await fetch(`https://api.npmjs.org/downloads/point/${range}/${name}`)
            if (!response.ok) return

            const value = Number((await response.json()).downloads)
            if (!Number.isFinite(value)) return

            downloads.value[name] = value
            localStorage.setItem(cacheKey, JSON.stringify({ value, time: Date.now() }))
        } catch {
            // 下载量请求失败时保持隐藏，不影响卡片
        }
    }))
}

onMounted(loadNpmDownloads)
</script>

<style scoped>
.project_page {
    max-width: 100%;
}

.project_grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
}

.project_card {
    display: flex;
    flex-direction: column;
    gap: 14px;
    height: 100%;
    padding: 20px;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    animation: cardFadeIn 0.5s ease backwards;
}

.project_card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow_card_hover);
}

@keyframes cardFadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.card_header {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    min-width: 0;
}

.card_icon {
    width: 42px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--primary_light);
    border-radius: 10px;
    color: var(--primary);
    flex-shrink: 0;
}

.card_icon svg {
    width: 21px;
    height: 21px;
}

.card_heading {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
}

.project_name {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
    color: var(--text_main);
    text-decoration: none;
    overflow-wrap: anywhere;
    transition: color 0.25s;
}

a.project_name:hover {
    color: var(--primary);
}

.external_icon {
    width: 12px;
    height: 12px;
    opacity: 0.4;
    flex-shrink: 0;
    transition: opacity 0.25s;
}

a.project_name:hover .external_icon {
    opacity: 0.8;
}

.card_meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
}

.project_tag {
    padding: 3px 10px;
    max-width: 100%;
    border-radius: 999px;
    background: var(--primary_light);
    color: var(--primary);
    font-size: 11px;
    font-weight: 500;
    line-height: 1.5;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.project_downloads {
    color: var(--text_light);
    font-size: 11px;
    font-weight: 500;
    line-height: 1.5;
    white-space: nowrap;
}

.project_desc {
    flex: 1;
    min-height: 42px;
    margin: 0;
    font-size: 13px;
    line-height: 1.6;
    color: var(--text_secondary);
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.card_actions {
    display: flex;
    gap: 10px;
}

.action_btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 9px 14px;
    border: none;
    border-radius: var(--radius_btn);
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.2;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.action_btn.primary {
    background: var(--primary);
    color: #ffffff;
}

.action_btn.primary:hover {
    background: var(--primary_hover);
}

.action_btn.primary svg {
    width: 15px;
    height: 15px;
}

.action_btn.npm {
    background: transparent;
    color: var(--text_secondary);
    border: 1px solid var(--border);
}

.action_btn.npm:hover {
    border-color: var(--primary);
    color: var(--primary);
}

.action_btn.secondary {
    background: transparent;
    color: var(--primary);
    border: 1px solid var(--primary);
}

.action_btn.secondary:hover {
    background: var(--primary_light);
}

.action_btn.disabled {
    background: transparent;
    color: var(--text_light);
    border: 1px dashed var(--border);
    cursor: not-allowed;
}

@media screen and (max-width: 600px) {
    .project_grid {
        grid-template-columns: 1fr;
        gap: 12px;
    }

    .project_card {
        padding: 16px;
        gap: 12px;
    }
}
</style>