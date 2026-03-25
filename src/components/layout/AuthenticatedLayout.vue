<template>
  <SearchProvider>
    <LayoutProvider>
      <SidebarProvider :defaultOpen="defaultOpen">
        <SkipToMain />
        <AppSidebar />
        <SidebarInset :class="cn(
          // Set content container, so we can use container queries
          '@container/content', // If layout is fixed, set the height // to 100svh to prevent overflow
          'has-data-[layout=fixed]:h-svh', // If layout is fixed and sidebar is inset,
          // // set the height to 100svh - spacing (total margins) to prevent overflow
          'peer-data-[variant=inset]:has-data-[layout=fixed]:h-[calc(100svh-(var(--spacing)*4))]',
        )
          ">
      

          <router-view />
        </SidebarInset>
      </SidebarProvider>
    </LayoutProvider>
  </SearchProvider>
</template>

<script setup lang="ts">
import { getCookie } from "@/lib/cookies";
import { cn } from "@/lib/utils";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import LayoutProvider from "./provider/LayoutProvider.vue";
import SearchProvider from "./provider/SearchProvider.vue";
import AppSidebar from "@/components/layout/AppSidebar.vue";
import SkipToMain from "@/components/SkipToMain.vue";

import Header from "./Header.vue";
const defaultOpen = getCookie("sidebar_state") !== "false";
</script>

<style scoped></style>
