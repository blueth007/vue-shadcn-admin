<template>
  <Popover defaultOpen>
    <PopoverTrigger asChild :class="cn('size-5 rounded-full', triggerProps?.class)">
      <Button variant='outline' size='icon'>
        <span class='sr-only'>Learn more</span>
        <CircleQuestionMark class='size-4 [&>circle]:hidden' />
      </Button>
    </PopoverTrigger>
    <PopoverContent side='top' align='start' {...contentProps} :class="cn('text-sm text-muted-foreground',
      contentProps?.class)">
      <slot />
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import { cn } from "@/lib/utils"
import { CircleQuestionMark } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

const props = defineProps<{
  defaultOpen: boolean
  contentProps: Record<string, any>
  triggerProps: Record<string, any>

}>()
</script>

<style scoped></style>
