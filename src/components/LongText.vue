<template>
    <template v-if="!isOverflown">
        <div ref='refCallback' :class="cn('truncate', props.class)">
            <slot></slot>
        </div>
    </template>
    <template v-else>
        <div class='hidden sm:block'>
            <TooltipProvider :delayDuration="0">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div ref="refCallback" :class="cn('truncate', props.class)">
                            <slot />
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p :class="props.contentClass">
                            <slot />
                        </p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
        <div class='sm:hidden'>
            <Popover>
                <PopoverTrigger asChild>
                    <div ref="refCallback" :class="cn('truncate', props.class)">
                        <slot />
                    </div>
                </PopoverTrigger>
                <PopoverContent :class="cn('w-fit', props.contentClass)">
                    <p>
                        <slot></slot>
                    </p>
                </PopoverContent>
            </Popover>
        </div>
    </template>
</template>

<script setup lang="ts">
import { cn } from '@/lib/utils'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip'
import { onMounted, ref, } from "vue";


const isOverflown = ref(false)
const refCallback = ref<HTMLDivElement | null>(null)

onMounted(() => {
    if (refCallback.value && checkOverflow(refCallback.value)) {
        isOverflown.value = true
    }
})
const props = defineProps<{
    class?: string
    contentClass?: string
}>()

const checkOverflow = (textContainer: HTMLDivElement | null) => {
    if (textContainer) {
        return (
            textContainer.offsetHeight < textContainer.scrollHeight ||
            textContainer.offsetWidth < textContainer.scrollWidth
        )
    }
    return false
}


</script>

<style scoped></style>