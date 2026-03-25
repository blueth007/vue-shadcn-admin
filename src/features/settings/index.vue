<template>

  <!-- {/* ===== Top Heading ===== */} -->
  <Header>
    <Search />
    <div class='ms-auto flex items-center space-x-4'>
      <ThemeSwitch />
      <ConfigDrawer />
      <ProfileDropdown />
    </div>
  </Header>
  <Main fixed>
    <div class="space-y-0.5">
      <h1 class="text-2xl font-bold tracking-tight md:text-3xl">Settings</h1>
      <p class="text-muted-foreground">
        Manage your account settings and set e-mail preferences.
      </p>
    </div>
    <Separator class="my-4 lg:my-6" />
    <div class="flex flex-1 flex-col space-y-2 overflow-hidden md:space-y-2 lg:flex-row lg:space-y-0 lg:space-x-12">
      <aside class="top-0 lg:sticky lg:w-1/5">
        <SidebarNav :items="sidebarNavItems" />
      </aside>
      <div class="flex w-full overflow-y-hidden p-1">
        <router-view />
      </div>
    </div>
  </Main>
</template>

<script setup lang="ts">
import Main from "@/components/layout/Main.vue";
import { Monitor, Bell, Palette, Wrench, UserCog } from "lucide-vue-next";
import { Separator } from "@/components/ui/separator";
import SidebarNav from "./components/SidebarNav.vue";
import Header from "@/components/layout/Header.vue";
import Search from "@/components/Search.vue";
import ThemeSwitch from "@/components/ThemeSwitch.vue";
import ConfigDrawer from "@/components/ConfigDrawer.vue";
import ProfileDropdown from "@/components/ProfileDropdown.vue";

const sidebarNavItems = [
  {
    title: "Profile",
    href: "/settings",
    icon: UserCog,
  },
  {
    title: "Account",
    href: "/settings/account",
    icon: Wrench,
  },
  {
    title: "Appearance",
    href: "/settings/appearance",
    icon: Palette,
  },
  {
    title: "Notifications",
    href: "/settings/notifications",
    icon: Bell,
  },
  {
    title: "Display",
    href: "/settings/display",
    icon: Monitor,
  },
];
</script>

<style scoped></style>
