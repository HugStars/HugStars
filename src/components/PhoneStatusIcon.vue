<template>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"
        stroke-linejoin="round" aria-hidden="true">
        <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
            stroke-width="1.8" />
        <path d="M10.5 18.8h3" stroke-width="1.8" />
        <g v-if="networkPaths.length || chargingPaths.length" stroke-width="1.5">
            <path v-for="(path, index) in networkPaths" :key="`network-${index}`" :d="path" />
            <path v-for="(path, index) in chargingPaths" :key="`charging-${index}`" :d="path" />
        </g>
    </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    network: {
        type: String,
        default: ''
    },
    charging: {
        type: Boolean,
        default: false
    }
})

const NETWORK_PATHS = {
    wifi: [
        'M8.5 6.9a5.1 5.1 0 0 1 7 0',
        'M10.2 8.5a2.8 2.8 0 0 1 3.6 0',
        'M12 9.9h.01'
    ],
    cellular: [
        'M9.3 10.4V8.7',
        'M12 10.4V6.8',
        'M14.7 10.4V5'
    ],
    ethernet: [
        'M12 4.4a3.2 3.2 0 0 0 0 6.4a3.2 3.2 0 0 0 0-6.4z',
        'M8.8 7.6h6.4',
        'M12 4.4c1.5 1.8 1.5 4.6 0 6.4',
        'M12 4.4c-1.5 1.8-1.5 4.6 0 6.4'
    ]
}

const CHARGING_SOLO_PATHS = [
    'M12.9 6.9 9.6 12.1h2.5l-.9 4.7 3.6-5.5h-2.5z'
]

const CHARGING_STACKED_PATHS = [
    'M12.9 11.3 10.4 14.5h1.7l-.6 2.8 2.9-3.8h-1.8z'
]

const networkPaths = computed(() => NETWORK_PATHS[props.network] || [])

const chargingPaths = computed(() => {
    if (!props.charging) return []
    return networkPaths.value.length ? CHARGING_STACKED_PATHS : CHARGING_SOLO_PATHS
})
</script>
