<template>
  <!-- {/* ===== Top Heading ===== */} -->
  <Header>
    <Search />
    <div class='ms-auto flex items-center gap-4'>
      <ThemeSwitch />
      <ConfigDrawer />
      <ProfileDropdown />
    </div>
  </Header>

  <!-- /* ===== Content ===== */  -->
  <Main fixed>
    <div>
      <h1 class="text-2xl font-bold tracking-tight">App Integrations</h1>
      <p class="text-muted-foreground">Here&apos;s a list of your apps for the integration!</p>
    </div>
    <div class="my-4 flex items-end justify-between sm:my-0 sm:items-center">
      <div class="flex flex-col gap-4 sm:my-4 sm:flex-row">
        <Input placeholder="Filter apps..." class="h-9 w-40 lg:w-62.5" :modelValue="searchTerm" @input="handleSearch" />
        <Select :modelValue="appType" @update:modelValue="handleTypeChange">
          <SelectTrigger class="w-36">
            <SelectValue>{{ appText.get(appType) }}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Apps</SelectItem>
            <SelectItem value="connected">Connected</SelectItem>
            <SelectItem value="notConnected">Not Connected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Select :modelValue="sort" @update:modelValue="handleSortChange">
        <SelectTrigger class="w-16">
          <SelectValue>
            <SlidersHorizontal :size="18" />
          </SelectValue>
        </SelectTrigger>
        <SelectContent align="end">
          <SelectItem value="asc">
            <div class="flex items-center gap-4">
              <ArrowUpAZ :size="16" />
              <span>Ascending</span>
            </div>
          </SelectItem>
          <SelectItem value="desc">
            <div class="flex items-center gap-4">
              <ArrowDownAZ :size="16" />
              <span>Descending</span>
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
    <Separator class="shadow-sm" />
    <ul class="faded-bottom no-scrollbar grid gap-4 overflow-auto pt-4 pb-16 md:grid-cols-2 lg:grid-cols-3">
      <template v-for="app in filteredApps" :key="app.name">
        <li class="rounded-lg border p-4 hover:shadow-md">
          <div class="mb-8 flex items-center justify-between">
            <div class="flex size-10 items-center justify-center rounded-lg bg-muted p-2">
              <component :is="app.logo" />
            </div>
            <Button variant="outline" size="sm" :class="`${app.connected
              ? 'border border-blue-300 bg-blue-50 hover:bg-blue-100 dark:border-blue-700 dark:bg-blue-950 dark:hover:bg-blue-900'
              : ''
              }`">
              {{ app.connected ? "Connected" : "Connect" }}
            </Button>
          </div>
          <div>
            <h2 class="mb-1 font-semibold">{{ app.name }}</h2>
            <p class="line-clamp-2 text-gray-500">{{ app.desc }}</p>
          </div>
        </li>
      </template>
    </ul>
  </Main>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { AcceptableValue } from "reka-ui";

import { SlidersHorizontal, ArrowUpAZ, ArrowDownAZ } from "lucide-vue-next";
import { SelectTrigger, SelectValue, SelectItem, SelectContent, Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Main from "@/components/layout/Main.vue";
import Header from "@/components/layout/Header.vue";

import Search from "@/components/Search.vue";
import ThemeSwitch from "@/components/ThemeSwitch.vue";
import ConfigDrawer from "@/components/ConfigDrawer.vue";
import ProfileDropdown from "@/components/ProfileDropdown.vue";


import { apps } from "./data/apps";
type AppType = "all" | "connected" | "notConnected";
type SortType = "asc" | "desc";

const route = useRoute();
const router = useRouter();

const {
  query: { filter = "", type = "all", sort: initSort = "asc" },
} = useRoute();

const appType = ref(type as AppType);
const sort = ref(initSort as SortType);
const searchTerm = ref(filter as string);

const appText = new Map<AppType, string>([
  ["all", "All Apps"],
  ["connected", "Connected"],
  ["notConnected", "Not Connected"],
]);

const setSort = (value: SortType) => {
  sort.value = value;
};

const setAppType = (value: AppType) => {
  appType.value = value;
};

const setSearchTerm = (value: string) => {
  searchTerm.value = value;
};

const filteredApps = computed(() => {
  return apps
    .sort((a, b) => (sort.value === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)))
    .filter((app) => (appType.value === "connected" ? app.connected : appType.value === "notConnected" ? !app.connected : true))
    .filter((app) => app.name.toLowerCase().includes(searchTerm.value.toLowerCase()));
});

const FilterQuery = computed(() => {
  return {
    filter: searchTerm.value === "" ? undefined : searchTerm.value,
    type: appType.value === "all" ? undefined : appType.value,
    sort: sort.value,
  };
});
const navigate = () => {
  router.push({
    query: FilterQuery.value,
  });
};
const handleSearch = (e: InputEvent) => {
  const filter = (e.target as HTMLInputElement)?.value;
  setSearchTerm(filter);
  navigate();
};

const handleTypeChange = (value: AcceptableValue) => {
  setAppType(value as AppType);
  navigate();
};

const handleSortChange = (sort: AcceptableValue) => {
  setSort(sort as SortType);
  navigate();
};
</script>
