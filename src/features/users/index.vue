<template>
  <UsersProvider>
    <Header fixed>
      <Search />
      <div class='ms-auto flex items-center space-x-4'>
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </div>
    </Header>
    <Main class="flex flex-1 flex-col gap-4 sm:gap-6">
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 class="text-2xl font-bold tracking-tight">User List</h2>
          <p class="text-muted-foreground">Manage your users and their roles here.</p>
        </div>
        <UsersPrimaryButtons />
      </div>

      <UsersTable />
    </Main>
    <UsersDialog />
  </UsersProvider>
</template>

<script setup lang="ts">
import UsersTable from "./components/UserTable.vue";
import Main from "@/components/layout/Main.vue";
import UsersDialog from "./components/UsersDialog.vue";
import Header from "@/components/layout/Header.vue";
import UsersProvider from "./components/UsersProvider.vue";
import Search from "@/components/Search.vue";
import ThemeSwitch from "@/components/ThemeSwitch.vue";
import ConfigDrawer from "@/components/ConfigDrawer.vue";
import ProfileDropdown from "@/components/ProfileDropdown.vue";

import UsersPrimaryButtons from "./components/UsersPrimaryButtons.vue";

//
</script>
