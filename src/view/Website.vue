<template>
    <div class="website_page">
        <div class="website_grid">
            <article v-for="(website, index) in websiteList" :key="website.id" class="website_card card"
                :style="{ animationDelay: `${index * 0.1}s` }">
                <div class="card_top">
                    <div class="card_icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="2" y1="12" x2="22" y2="12" />
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10" />
                        </svg>
                    </div>
                    <div class="card_info">
                        <a :href="website.url" target="_blank" rel="noopener noreferrer" class="website_name">
                            {{ website.title }}
                        </a>
                        <span class="website_tag">{{ website.subtitle || '网站' }}</span>
                    </div>
                </div>

                <p class="website_desc">{{ website.info || '暂无简介' }}</p>

                <div class="card_bottom">
                    <span class="website_domain">{{ formatDomain(website.url) }}</span>
                    <a :href="website.url" target="_blank" rel="noopener noreferrer" class="visit_btn">
                        访问
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </article>
        </div>
    </div>
</template>

<script setup>
import { websiteList } from '@/data/websites.js'

function formatDomain(url) {
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}
</script>

<style scoped>
.website_page {
    max-width: 100%;
}

.website_grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 16px;
}

.website_card {
    display: flex;
    flex-direction: column;
    gap: 14px;
    height: 100%;
    padding: 20px;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    animation: cardFadeIn 0.5s ease backwards;
}

.website_card:hover {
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

.card_top {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    min-width: 0;
}

.card_icon {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--primary_light);
    border-radius: 10px;
    color: var(--primary);
    flex-shrink: 0;
}

.card_icon svg {
    width: 22px;
    height: 22px;
}

.card_info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.website_name {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
    color: var(--text_main);
    text-decoration: none;
    overflow-wrap: anywhere;
    transition: color 0.25s;
}

.website_name:hover {
    color: var(--primary);
}

.website_tag {
    color: var(--primary);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.5;
    overflow-wrap: anywhere;
}

.website_desc {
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

.card_bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.website_domain {
    min-width: 0;
    margin: 0;
    font-size: 12px;
    color: var(--text_light);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.visit_btn {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 8px 14px;
    background: var(--primary);
    color: #ffffff;
    border-radius: var(--radius_btn);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.2;
    text-decoration: none;
    transition: background-color 0.25s ease;
}

.visit_btn:hover {
    background: var(--primary_hover);
}

.visit_btn svg {
    width: 14px;
    height: 14px;
}

@media screen and (max-width: 600px) {
    .website_grid {
        grid-template-columns: 1fr;
        gap: 12px;
    }

    .website_card {
        padding: 16px;
        gap: 12px;
    }
}
</style>