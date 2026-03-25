<template>
    <slot></slot>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, computed, watch } from 'vue'

import { useTheme } from '@/context/theme-provider'

const { theme, applyTheme } = useTheme();
const resolvedTheme = computed(() => {
    if (theme.value === "system") {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return theme.value;
});

watch(theme, () => {
    applyTheme(resolvedTheme.value)
})
const handleChange = () => {
    console.log('Theme changed function', theme.value, resolvedTheme);
    if (theme.value === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
        applyTheme(systemTheme)
    }
}
onMounted(() => {
    applyTheme(resolvedTheme.value)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', handleChange)
})

onUnmounted(() => {
    window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', handleChange)
})

</script>

<style scoped></style>