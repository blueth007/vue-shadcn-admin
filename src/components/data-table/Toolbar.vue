<template>
  <div class="flex items-center justify-between">
    <div class="flex flex-1 flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:space-x-2">
      <Input :placeholder="searchPlaceholder" v-model="searchValue" @input="handleSearch" class="h-8 w-37.5 lg:w-62.5" />

      <div class="flex gap-x-2">
        <template v-for="filter in filters.filter((item) => table.getColumn(item.columnId))" :key="filter.columnId">
          <DataTableFacetedFilter
            v-if="table.getColumn(filter.columnId)"
            :column="table.getColumn(filter.columnId)"
            :title="filter.title"
            :options="filter.options"
          >
            {{ filter.title }}
          </DataTableFacetedFilter>
        </template>
      </div>

      <Button variant="ghost" v-if="isFiltered" @click="handleRest" class="h-8 px-2 lg:px-3">
        Reset
        <X class="ms-2 h-4 w-4" />
      </Button>
    </div>
    <DataTableViewOptions :table="table" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { type LucideIcon, X } from "lucide-vue-next";
import { type Table } from "@tanstack/vue-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTableFacetedFilter, DataTableViewOptions } from "@/components/data-table";
import { type Task } from "@/features/tasks/data/schema";

type DataTableToolbarProps<Task> = {
  table: Table<Task>;
  searchPlaceholder?: string;
  searchKey?: string;
  filters?: {
    columnId: string;
    title: string;
    options: {
      label: string;
      value: string;
      icon?: LucideIcon;
    }[];
  }[];
};

const props = defineProps<DataTableToolbarProps<Task>>();

const { table, searchPlaceholder = "Search...", searchKey, filters = [] } = props;
const column = computed(() => searchKey && table.getColumn(searchKey as string));

const isFiltered = computed(() => table.getState().columnFilters.length > 0 || table.getState().globalFilter);
const searchValue = ref((column.value && (column.value.getFilterValue() as string)) || (table.getState().globalFilter as string) || "");

const handleSearch = (event: InputEvent) => {
  const _value = (event.target as HTMLInputElement).value as string;
  searchValue.value = _value;

  if (column.value) {
    column.value.setFilterValue(_value);
    console.log("search key  filter");
  } else {
    table.setGlobalFilter(_value);
    console.log("global filter");
  }
};
const handleRest = () => {
  table.resetColumnFilters();
  table.setGlobalFilter("");
  searchValue.value = "";
};
</script>
