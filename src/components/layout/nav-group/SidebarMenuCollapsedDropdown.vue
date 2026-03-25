<template>
    <SidebarMenuItem>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <SidebarMenuButton tooltip="item.title" :isActive="checkIsActive(href, item)">
                    <component :is="item.icon" v-if="item.icon" />
                    <span>{{ item.title }}</span>
                    <NavBadge v-if="item.badge">{{ item.badge }}</NavBadge>
                    <ChevronRight
                        class='ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' />
                </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent side='right' align='start' :sideOffset="4">
                <DropdownMenuLabel>
                    {{ item.title }} {{ item.badge ? `(${item.badge})` : '' }}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <template v-for="sub in item.items" :key="`${sub.title}-${sub.url}`">
                    <DropdownMenuItem asChild>
                        <RouterLink :to="sub.url" :class="`${checkIsActive(href, sub) ? 'bg-secondary' : ''}`">
                            <component :is="sub.icon" v-if="sub.icon" />
                            <span class='max-w-52 text-wrap'>{{ sub.title }}</span>
                            <span v-if="sub.badge" class='ms-auto text-xs'>{{ sub.badge }}</span>
                        </RouterLink>
                    </DropdownMenuItem>
                </template>
            </DropdownMenuContent>
        </DropdownMenu>
    </SidebarMenuItem>
</template>

<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import { checkIsActive } from './nav-group-utils'
import {
    SidebarMenuItem,
    SidebarMenuButton,
} from "@/components/ui/sidebar"
import NavBadge from './NavBadge.vue'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../../ui/dropdown-menu'
import {
    type NavCollapsible,
} from '../types'
const { item, href } = defineProps<{ item: NavCollapsible; href: string }>()

</script>

<style scoped></style>