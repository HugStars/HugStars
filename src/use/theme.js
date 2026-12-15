import { ref, readonly } from 'vue'

const theme = ref('light')
let media = null

// 根据系统配色同步根元素主题与响应式状态
function applySystemTheme() {
    theme.value = media && media.matches ? 'dark' : 'light'
    if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = theme.value
    }
}

/**
 * 监听系统配色变化，让页面主题跟随系统
 * @returns {void}
 */
export function initSystemTheme() {
    if (typeof window === 'undefined' || !window.matchMedia) return
    media = window.matchMedia('(prefers-color-scheme: dark)')
    applySystemTheme()
    media.addEventListener('change', applySystemTheme)
}

/**
 * 获取当前实际主题
 * @returns {{ theme: import('vue').Readonly<import('vue').Ref<'light' | 'dark'>> }} 当前主题状态
 */
export function usePageTheme() {
    if (!media) initSystemTheme()
    return { theme: readonly(theme) }
}
