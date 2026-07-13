<template>
    <div class="website_page">
        <div class="website_grid">
            <div class="website_card" v-for="(website, index) in websiteList" :key="website.id"
                :style="{ animationDelay: `${index * 0.1}s` }">
                <div class="card_top">
                    <div class="card_icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="2" y1="12" x2="22" y2="12" />
                            <path
                                d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10" />
                        </svg>
                    </div>
                    <div class="card_info">
                        <a :href="website.url" target="_blank" rel="noopener noreferrer" class="website_name">
                            {{ website.title }}
                        </a>
                        <span class="website_tag">{{ website.subtitle }}</span>
                    </div>
                </div>

                <p class="website_desc">{{ website.info }}</p>

                <div class="card_bottom">
                    <p class="website_domain">{{ website.url }}</p>
                    <a :href="website.url" target="_blank" rel="noopener noreferrer" class="visit_btn">
                        访问
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { websiteList } from '@/data/websites.js'
</script>

<style scoped>
.website_page {
    max-width: 100%;
}

.page_header {
    text-align: center;
    margin-bottom: 32px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border);
}

.page_title {
    font-size: 28px;
    font-weight: 600;
    color: var(--text_main);
    margin: 0 0 8px;
}

.page_subtitle {
    font-size: 14px;
    color: var(--text_light);
    margin: 0;
}

.website_grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
}

.website_card {
    background: var(--bg_card);
    border-radius: var(--radius_card);
    padding: 24px;
    border: 1px solid var(--border);
    transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    display: flex;
    flex-direction: column;
    gap: 16px;
    cursor: pointer;
    min-height: 280px;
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

.website_card:hover {
    border-color: var(--primary);
    box-shadow: var(--shadow_hover);
}

.card_top {
    display: flex;
    align-items: flex-start;
    gap: 12px;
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
    transition: background-color 0.25s ease;
}

.card_icon svg {
    width: 22px;
    height: 22px;
}

.card_info {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.website_name {
    font-size: 17px;
    font-weight: 600;
    color: var(--text_main);
    text-decoration: none;
    transition: color 0.25s ease;
}

.website_name:hover {
    color: var(--primary);
}

.website_domain {
    font-size: 13px;
    color: var(--text_light);
    margin: 0;
}

.website_desc {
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

.card_bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.website_tag {
    display: inline-block;
    color: var(--primary);
    font-size: 12px;
    font-weight: 500;
    border-radius: 12px;
}

.visit_btn {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 8px 14px;
    background: var(--primary);
    color: #ffffff;
    border-radius: var(--radius_btn);
    font-size: 13px;
    font-weight: 500;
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
        gap: 16px;
    }

    .card_top {
        align-items: center;
    }
}
</style>
