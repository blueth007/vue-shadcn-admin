<template>
  <TasksProvider>
    <Header fixed>
      <Search />
      <div class='ms-auto flex items-center space-x-4'>
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </div>
    </Header>
    <Main class="flex flex-1 flex-col gap-4 sm:gap-6  ">
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 class="text-2xl font-bold tracking-tight">Tasks</h2>
          <p class="text-muted-foreground">Here&apos;s a list of your tasks for this month!</p>
        </div>
        <TasksPrimaryButtons />
      </div>

      <TasksTable :data="tasks" />
    </Main>

    <TasksDialogs />
  </TasksProvider>
</template>

<script setup lang="ts">
import TasksDialogs from "./components/tasks-dialogs.vue";
import Header from "@/components/layout/Header.vue";
import TasksProvider from "./components/tasks-provider.vue";
import Main from "@/components/layout/Main.vue";
import TasksPrimaryButtons from "./components/tasks-primary-buttons.vue";
import TasksTable from "./components/tasks-table.vue";
import Search from "@/components/Search.vue";
import ThemeSwitch from "@/components/ThemeSwitch.vue";
import ConfigDrawer from "@/components/ConfigDrawer.vue";
import ProfileDropdown from "@/components/ProfileDropdown.vue";

import { tasks } from "./data/tasks";
</script>

<style scoped></style>
