<template>
    <div>
        <SectionTitle title='Direction' :showReset="defaultDir !== dir" @reset="() => setDir(defaultDir)" />
        <RadioGroupList :items="dirOptions" :value="dir" @valueChange="(value) => setDir(value as any)" />
        <div id='direction-description' className='sr-only'>
            Choose between left-to-right or right-to-left site direction
        </div>
    </div>
</template>

<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'
import { useDirection } from '@/context/direction-provider'
import IconDir from "@/assets/custom/icon-dir.svg?component"
import RadioGroupList from './RadioGroupList.vue'
import { h } from 'vue';

const dirOptions = [
    {
        value: 'ltr',
        label: 'Left to Right',
        icon: () => h(IconDir, { dir: 'ltr' }),
    },
    {
        value: 'rtl',
        label: 'Right to Left',
        icon: () => h(IconDir, { dir: 'rtl', class: 'rotate-y-180' }),
    },
]

const { defaultDir, dir, setDir } = useDirection()
</script>

<style scoped></style>