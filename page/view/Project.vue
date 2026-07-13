<template>
    <div class="project_page">
        <div class="project_grid">
            <div class="project_card" v-for="(project, index) in projectList" :key="project.id"
                :style="{ animationDelay: `${index * 0.1}s` }">
                <div class="card_header">
                    <div class="card_icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                        </svg>
                    </div>
                    <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer"
                        class="project_name">
                        {{ project.name }}
                        <svg class="external_icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2">
                            <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4" />
                            <path d="M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                    <span v-else class="project_name">{{ project.name }}</span>
                </div>

                <p class="project_tag">{{ project.subtitle }}</p>
                <p class="project_desc">{{ project.info }}</p>

                <div class="card_actions">
                    <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer"
                        class="action_btn primary">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path
                                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                    </a>
                    <span v-else class="action_btn disabled">暂未开源</span>

                    <a v-if="project.link" :href="project.link" target="_blank" rel="noopener noreferrer"
                        class="action_btn secondary">
                        访问
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { projectList } from '@/data/projects.js'
</script>

<style scoped>
.project_page {
    max-width: 100%;
}

.project_grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
}

.project_card {
    background: var(--bg_card);
    border-radius: var(--radius_card);
    padding: 24px;
    border: 1px solid var(--border);
    transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    cursor: pointer;
    min-height: 300px;
    opacity: 0;
    transform: translateY(20px);
    animation: cardFadeIn 0.5s ease forwards;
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

.project_card:hover {
    border-color: var(--primary);
    box-shadow: var(--shadow_hover);
}

.card_header {
    display: flex;
    align-items: center;
    gap: 12px;
}

.card_icon {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--primary_light);
    border-radius: 10px;
    color: var(--primary);
    flex-shrink: 0;
    transition: background-color 0.25s ease;
}

.card_icon svg {
    width: 20px;
    height: 20px;
}

.project_name {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 17px;
    font-weight: 600;
    color: var(--text_main);
    text-decoration: none;
    transition: color 0.25s ease;
}

.project_name:hover {
    color: var(--primary);
}

.external_icon {
    width: 12px;
    height: 12px;
    opacity: 0.4;
    transition: opacity 0.25s ease;
}

.project_name:hover .external_icon {
    opacity: 0.8;
}

.project_tag {
    display: inline-block;
    padding: 4px 12px;
    background: var(--primary_light);
    color: var(--primary);
    font-size: 12px;
    font-weight: 500;
    border-radius: 12px;
}

.project_desc {
    font-size: 14px;
    color: var(--text_secondary);
    line-height: 1.6;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    height: 45px;
}

.card_actions {
    display: flex;
    width: 100%;
    gap: 10px;
}

.action_btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 14px;
    border-radius: var(--radius_btn);
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
    transition: background-color 0.25s ease, border-color 0.25s ease;
    border: none;
    cursor: pointer;
    font-family: inherit;
}

.action_btn.primary {
    background: var(--primary);
    color: #ffffff;
}

.action_btn.primary:hover {
    background: var(--primary_hover);
}

.action_btn.primary svg {
    width: 14px;
    height: 14px;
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
        gap: 16px;
    }
}
</style>
