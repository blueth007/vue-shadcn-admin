<template>
    <SidebarGroup>
        <SidebarGroupLabel>{{ title }}</SidebarGroupLabel>
        <SidebarMenu>
            <template v-for="item in items" :key="`${item.title}-${item.url}`">

                <template v-if="!item.items">
                    <SidebarMenuLink :item="item" :href="href" />
                </template>
                <template v-else-if="state === 'collapsed' && !isMobile">
                    <SidebarMenuCollapsedDropdown :item="item" :href="href" />
                </template>
                <SidebarMenuCollapsible :item="item" :href="href" v-else />
            </template>

        </SidebarMenu>
    </SidebarGroup>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,

    useSidebar,
} from '@/components/ui/sidebar'
import SidebarMenuLink from "./nav-group/SidebarMenuLink.vue";
import SidebarMenuCollapsible from "./nav-group/SidebarMenuCollapsible.vue";
import SidebarMenuCollapsedDropdown from "./nav-group/SidebarMenuCollapsedDropdown.vue";
import {

    type NavGroup as NavGroupProps,
} from './types'
import { watch, ref, } from 'vue';

const route = useRoute()
const { state, isMobile } = useSidebar()
const href = ref(route.path)
const { title, items } = defineProps<NavGroupProps>()

watch(
    () => route.path,
    (newPath) => {
        // You can perform actions based on the new path if needed
        console.log('Route changed to:', newPath)
        href.value = newPath
    }
)


</script>