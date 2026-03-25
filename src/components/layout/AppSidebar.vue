<template>
  <Sidebar :collapsible="collapsible" :variant="variant">
    <SidebarHeader>
      <TeamSwitcher :teams="sidebarData.teams" />
    </SidebarHeader>
    <SidebarContent>
      <template v-for="group in sidebarData.navGroups" :key="group.title">
        <NavGroup :items="group.items" :title="group.title" />
      </template>
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="sidebarData.user" />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>

<script setup lang="ts">
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail, type SidebarProps } from "@/components/ui/sidebar";
import TeamSwitcher from "./TeamSwitcher.vue";
// import { AppTitle } from './app-title'
import NavGroup from "./NavGroup.vue";
import NavUser from "./NavUser.vue";

import { sidebarData } from "./data/sidebar-data";
import { useLayout } from "@/context/layout-provider";
const props = defineProps<SidebarProps>()
const { collapsible, variant } = useLayout();
</script>
