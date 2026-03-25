<template>
    <Collapsible as-child :defaultOpen="checkIsActive(href, item, true)" class='group/collapsible'>
        <SidebarMenuItem>
            <CollapsibleTrigger as-child>
                <SidebarMenuButton :tooltip="item.title">
                    <component :is="item.icon" v-if="item.icon" />
                    <span>{{ item.title }}</span>
                    <NavBadge v-if="item.badge">{{ item.badge }}</NavBadge>
                    <ChevronRight
                        class='ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 rtl:rotate-180' />
                </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent class='CollapsibleContent'>
                <SidebarMenuSub>
                    <SidebarMenuSubItem v-for="subItem in item.items" :key="`${item.title}-${subItem.title}`">
                        <SidebarMenuSubButton as-child :isActive="checkIsActive(href, subItem)">
                            <RouterLink :to="subItem.url" @click=" setOpenMobile(false)">
                                <component :is="subItem.icon" v-if="subItem.icon" />
                                <span class='max-w-52 text-wrap'>{{ subItem.title }}</span>
                                <span v-if="subItem.badge" class='ms-auto text-xs'>{{ subItem.badge }}</span>
                            </RouterLink>
                        </SidebarMenuSubButton>

                    </SidebarMenuSubItem>
                </SidebarMenuSub>
            </CollapsibleContent>
        </SidebarMenuItem>
    </Collapsible>

</template>

<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'
import {

    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    useSidebar,
} from '@/components/ui/sidebar'
import { checkIsActive } from './nav-group-utils'
import {
    Collapsible,
    CollapsibleTrigger, CollapsibleContent,
} from "@/components/ui/collapsible"
import NavBadge from './NavBadge.vue'
import {
    type NavCollapsible,
} from '../types'
const { item, href } = defineProps<{ item: NavCollapsible; href: string }>()


const { setOpenMobile } = useSidebar()

</script>

<style scoped></style>