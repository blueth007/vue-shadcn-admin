<template>

    <slot />

</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useSearch } from '@/context/search-provider'
const { open, setOpen } = useSearch();

const down = (e: KeyboardEvent) => {
    if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        console.log('search provider keydown open')
        setOpen(!open.value)
    }
}

onMounted(() => {

    document.addEventListener('keydown', down)
});


onUnmounted(() => {
    document.removeEventListener('keydown', down)
})


</script>