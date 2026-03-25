<template>
    <div :class="cn('mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground', props.class)">
        {{ title }}
        <Button v-if="showReset" size='icon' variant='secondary' class='size-4 rounded-full' @click='onReset'>
            <RotateCcw class='size-3' />
        </Button>

    </div>
</template>

<script setup lang="ts">
import { Button } from '../ui/button';
import { type HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils';
import { RotateCcw } from 'lucide-vue-next';

const props = defineProps<{
    title: string,
    showReset?: boolean,
    class?: HTMLAttributes["class"]
}>()
const emits = defineEmits<{
    (e: "reset"): void
}>();
const onReset = () => {
    emits('reset')
}


</script>

<style scoped></style>