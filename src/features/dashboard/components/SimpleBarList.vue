<template>
    <div>
        <ul class='space-y-3'>
            <li v-for="i in items" key="i.name" class='flex items-center justify-between gap-3'>
                <div class='min-w-0 flex-1'>
                    <div class='mb-1 truncate text-xs text-muted-foreground'>
                        {{ i.name }}
                    </div>
                    <div class='h-2.5 w-full rounded-full bg-muted'>
                        <div :style="{ width: `${Math.round((i.value / Math.max(...items.map((i) => i.value), 1)) * 100)}%` }"
                            :class="`h-2.5 rounded-full ${barClass}`" />
                    </div>
                </div>
                <div class='ps-2 text-xs font-medium tabular-nums'>
                    {{ valueFormatter ? valueFormatter(i.value) : i.value }}
                </div>
            </li>


        </ul>
    </div>
</template>

<script setup lang="ts">

defineProps<{
    items: { name: string; value: number }[]
    barClass?: string
    valueFormatter?: (n: number) => string
}>()
</script>

<style scoped></style>