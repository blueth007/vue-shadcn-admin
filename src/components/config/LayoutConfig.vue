<template>
    <div class='max-md:hidden'>
        <SectionTitle title='Layout' :showReset="radioState !== 'default'" @reset="() => {
            setOpen(true)
            setCollapsible(defaultCollapsible)
        }" />
        <RadioGroupList :items="layoutOptions" :value="radioState" @valueChange="(v) => {
            if (v === 'default') {
                setOpen(true)
                return
            }
            setOpen(false)
            setCollapsible(v as Collapsible)
        }" />
        <div id='layout-description' className='sr-only'>
            Choose between default expanded, compact icon-only, or full layout mode
        </div>
    </div>
</template>

<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'
import { type Collapsible, useLayout } from '@/context/layout-provider'
import RadioGroupList from './RadioGroupList.vue'
import IconLayoutDefault from "@/assets/custom/icon-layout-default.svg?component"
import IconLayoutCompact from "@/assets/custom/icon-layout-compact.svg?component"
import IconLayoutFull from "@/assets/custom/icon-layout-full.svg?component"
import { computed } from 'vue'

const layoutOptions = [
    {
        value: 'default',
        label: 'Default',
        icon: IconLayoutDefault,
    },
    {
        value: 'icon',
        label: 'Compact',
        icon: IconLayoutCompact,
    },
    {
        value: 'offcanvas',
        label: 'Full layout',
        icon: IconLayoutFull,
    },
]
import { useSidebar } from '../ui/sidebar'


const { defaultCollapsible, collapsible, setCollapsible } = useLayout()
const { open, setOpen } = useSidebar()
const radioState = computed(() => open.value ? 'default' : collapsible.value)

</script>

<style scoped></style>