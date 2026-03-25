<template>
  <div class="w-full flex">
    <div class="flex items-center space-x-2">
      <!--  input status  role  -->
      <Input
        class="h-8 w-37.5 lg:w-62.5"
        placeholder="Filter username..."
        :model-value="table.getColumn('username')?.getFilterValue() as string"
        @update:model-value="table.getColumn('username')?.setFilterValue($event)"
      />
      <!-- filter dropdown-menu -->
      <template v-for="filter in filters.filter((item) => table.getColumn(item.columnId))" :key="filter.columnId">
        <DataTableFacetedFilter
          v-if="table.getColumn(filter.columnId)"
          :column="table.getColumn(filter.columnId)"
          :title="filter.title"
          :options="filter.options"
        />
      </template>
      <!-- reset button -->
      <Button
        v-if="isFiltered"
        variant="ghost"
        @click="
          () => {
            table.resetColumnFilters();
            table.setGlobalFilter('');
          }
        "
        class="h-8 px-2 lg:px-3"
      >
        Reset
        <X class="ms-2 h-4 w-4" />
      </Button>
    </div>

    <!--  columns filter -->
    <DataTableViewOptions :table="table" />
  </div>
</template>

<script setup lang="ts">
import { X } from "lucide-vue-next";
import { type PropType, computed } from "vue";
import { type Table } from "@tanstack/vue-table";
import { type User } from "../data/schema";
import { DataTableFacetedFilter, DataTableViewOptions } from "@/components/data-table";
import { Input } from "@/components/ui/input";
import { roles } from "../data/data";
import { Button } from "@/components/ui/button";

const props = defineProps({
  table: {
    type: Object as PropType<Table<User>>,
    required: true,
  },
});
const { table } = props;

const filters = [
  {
    columnId: "status",
    title: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
      { label: "Invited", value: "invited" },
      { label: "Suspended", value: "suspended" },
    ],
  },
  {
    columnId: "role",
    title: "Role",
    options: roles.map((role) => ({ ...role })),
  },
];
const isFiltered = computed(() => table.getState().columnFilters.length > 0 || table.getState().globalFilter);
</script>

<style scoped></style>
