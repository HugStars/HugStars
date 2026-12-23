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
    wifi: {
        viewBox: '0 0 24 24',
        paths: [
            'M2.5 8.5a14 14 0 0 1 19 0',
            'M5.5 12a9.5 9.5 0 0 1 13 0',
            'M8.5 15.5a5 5 0 0 1 7 0',
            'M12 19h.01'
        ]
    },
    cellular: {
        viewBox: '0 0 24 24',
        paths: [
            'M4 20v-4',
            'M9 20v-8',
            'M14 20v-12',
            'M19 20V4'
        ]
    },
    ethernet: {
        viewBox: '0 0 24 24',
        paths: [
            'M12 3a9 9 0 0 0 0 18a9 9 0 0 0 0-18z',
            'M3 12h18',
            'M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9s1.3-6.5 3.8-9z'
        ]
    },
    charging: {
        viewBox: '0 0 24 24',
        paths: [
            'M13 2 4 14h7l-1 8 9-12h-7l1-8z'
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
    video: {
        viewBox: '0 0 24 24',
        paths: [
            'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
            'm10 9 5 3-5 3V9z'
        ]
    },
    watch: {
        viewBox: '0 0 24 24',
        paths: [
            'M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6',
            'M9 18v1.5A1.5 1.5 0 0 0 10.5 21h3a1.5 1.5 0 0 0 1.5-1.5V18',
            'M8 6h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z'
        ]
    }
}

const icon = computed(() => ICONS[props.name] || { viewBox: '0 0 24 24', paths: [] })
</script>
