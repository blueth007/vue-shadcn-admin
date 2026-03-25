<template>
    <Header fixed class='border-b'>
        <Search />
        <div class='ms-auto flex items-center space-x-4'>
            <ThemeSwitch />
            <ConfigDrawer />
            <ProfileDropdown />
        </div>
    </Header>
    <div class='flex-1 [&>div]:h-full'>
        <router-view />
    </div>
</template>

<script setup lang="ts">
import Header from "@/components/layout/Header.vue";
import Search from "@/components/Search.vue";
import ThemeSwitch from "@/components/ThemeSwitch.vue";
import ConfigDrawer from "@/components/ConfigDrawer.vue";
import ProfileDropdown from "@/components/ProfileDropdown.vue";

</script>

<style scoped></style>