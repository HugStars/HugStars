<template>
    <svg :viewBox="icon.viewBox" aria-hidden="true">
        <path v-for="(d, index) in icon.paths" :key="index" :d="d" fill="none" stroke="currentColor"
            stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    name: {
        type: String,
        required: true
    }
})

const ICONS = {
    pc: {
        viewBox: '0 0 24 24',
        paths: [
            'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
            'M12 16v4',
            'M8 20h8'
        ]
    },
    phone: {
        viewBox: '0 0 24 24',
        paths: [
            'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z',
            'M10.5 17.5h3'
        ]
    },
    earphone: {
        viewBox: '0 0 24 24',
        paths: [
            'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3'
        ]
    },
    music: {
        viewBox: '0 0 24 24',
        paths: [
            'M9 18V5l12-2v13',
            'M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0z',
            'M21 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0z'
        ]
    },
    watch: {
        viewBox: '0 0 24 24',
        paths: [
            'M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6',
            'M9 18v1.5A1.5 1.5 0 0 0 10.5 21h3a1.5 1.5 0 0 0 1.5-1.5V18',
            'M8 6h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z'
        ]
    },
    heart: {
        viewBox: '0 0 24 24',
        paths: [
            'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
        ]
    }
}

const icon = computed(() => ICONS[props.name] || { viewBox: '0 0 24 24', paths: [] })
</script>
