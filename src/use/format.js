/**
 * 格式化数量，超过一千显示 k，超过一百万显示 m
 * @param {number} value 原始数量
 * @returns {string} 例如 1.2k
 */
export function formatCount(value) {
    if (!Number.isFinite(value)) return ''
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}m`
    if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`
    return String(value)
}
