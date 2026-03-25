<template>
    <div>
        <SectionTitle title='Sidebar' :showReset="variant !== defaultVariant"
            @reset="() => setVariant(defaultVariant)" />
        <RadioGroupList :items="sidebarOptions" :value="variant" @valueChange="(value) => setVariant(value as any)" />
        <div id='theme-description' class='sr-only'>
            Choose between inset, floating, or standard sidebar layout
        </div>
    </div>
</template>

<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'
import { useLayout } from '@/context/layout-provider'
import RadioGroupList from './RadioGroupList.vue'
import IconSidebarInset from "@/assets/custom/icon-sidebar-inset.svg?component"
import IconSidebarFloating from "@/assets/custom/icon-sidebar-floating.svg?component"
import IconSidebarSidebar from "@/assets/custom/icon-sidebar-sidebar.svg?component"

const sidebarOptions = [
    {
        value: 'inset',
        label: 'Inset',
        icon: IconSidebarInset,
    },
    {
        value: 'floating',
        label: 'Floating',
        icon: IconSidebarFloating,
    },
    {
        value: 'sidebar',
        label: 'Sidebar',
        icon: IconSidebarSidebar,
    },
]

const { defaultVariant, variant, setVariant } = useLayout()
</script>

<style scoped></style>