<template>
    <SidebarMenuItem>
        <SidebarMenuButton asChild :isActive="checkIsActive(href, item)" :tooltip="item.title">
            <RouterLink :to="item.url + ''" @click="() => setOpenMobile(false)">
                <component :is="item.icon" v-if="item.icon" />
                <span>{{ item.title }}</span>
                <NavBadge v-if="item.badge">{{ item.badge }}</NavBadge>
            </RouterLink>
        </SidebarMenuButton>
    </SidebarMenuItem>
</template>

<script setup lang="ts">
import NavBadge from './NavBadge.vue'

import {
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar'
import { type NavLink } from '../types'
import { checkIsActive } from './nav-group-utils'
defineProps<{ item: NavLink; href: string }>()

const { setOpenMobile } = useSidebar()



</script>

<style scoped></style>