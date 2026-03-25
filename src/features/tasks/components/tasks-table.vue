<template>
  <div class="max-sm:has-[div[role='toolbar']]:mb-16 flex flex-1 flex-col gap-4">
    <DataTableToolbar
      :table="table"
      searchPlaceholder="Filter by title or ID..."
      :filters="[
        {
          columnId: 'status',
          title: 'Status',
          options: statuses,
        },
        {
          columnId: 'priority',
          title: 'Priority',
          options: priorities,
        },
      ]"
    />
    <div class="overflow-hidden rounded-md border">
      <Table class="min-w-xl">
        <TableHeader>
          <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
            <TableHead
              v-for="header in headerGroup.headers"
              :key="header.id"
              :colSpan="header.colSpan"
              :class="cn((header.column.columnDef.meta as any)?.class, (header.column.columnDef.meta as any)?.tdClass)"
            >
              <FlexRender v-if="!header.isPlaceholder" :render="header.column.columnDef.header" :props="header.getContext()" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="table.getRowModel().rows?.length">
            <TableRow v-for="row in table.getRowModel().rows" :key="row.id" :data-state="row.getIsSelected() && 'selected'">
              <TableCell
                v-for="cell in row.getVisibleCells()"
                :key="cell.id"
                :class="cn((cell.column.columnDef.meta as any)?.class, (cell.column.columnDef.meta as any)?.tdClass)"
              >
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </TableCell>
            </TableRow>
          </template>

          <TableRow v-else>
            <TableCell :colSpan="columns.length" class="h-24 text-center"> No results. </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
    <DataTablePagination :table="table" class="mt-auto" />
    <DataTableBulkActions :table="table" />
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref, watchEffect } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  type SortingState,
  type VisibilityState,
  // type ColumnFiltersState,
  type PaginationState,
  FlexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
} from "@tanstack/vue-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataTableToolbar, DataTablePagination } from "@/components/data-table";
import DataTableBulkActions from "./data-table-bulk-actions.vue";
import { type Task } from "../data/schema";
import { priorities, statuses } from "../data/data";
import { useTableUrlState } from "@/hooks/use-table-url-state";
import { cn } from "@/lib/utils";
import { tasksColumns as columns } from "./tasks-columns";

const props = defineProps<{
  data: Array<Task>;
}>();

// const columnFilters = ref<ColumnFiltersState>([]);
// const globalFilter = ref("");
// const pagination = ref<PaginationState>({ pageIndex: 0, pageSize: 10 });

const {
  globalFilter,
  onGlobalFilterChange,
  columnFilters,
  pagination,
  onColumnFiltersChange,
  onPaginationChange,
  ensurePageInRange,
  setQuerySearch,
} = useTableUrlState({
  search: useRoute().query,
  navigate: useRouter().push,
  pagination: { defaultPage: 1, defaultPageSize: 10 },
  globalFilter: { enabled: true, key: "filter" },
  columnFilters: [
    { columnId: "status", searchKey: "status", type: "array" },
    { columnId: "priority", searchKey: "priority", type: "array" },
  ],
});
const route = useRoute();
const rowSelection = ref({}),
  sorting = ref<SortingState>([]),
  columnVisibility = ref<VisibilityState>({});

const table = useVueTable({
  get data() {
    return props.data;
  },

  columns,
  getCoreRowModel: getCoreRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFacetedRowModel: getFacetedRowModel(),
  getFacetedUniqueValues: getFacetedUniqueValues(),
  // 定义的change函数
  onGlobalFilterChange,
  onColumnFiltersChange,
  onPaginationChange,
  // onColumnFiltersChange: (updaterOrValue) => {
  //   console.log("onColumnFiltersChange", updaterOrValue);
  //   columnFilters.value = typeof updaterOrValue === "function" ? updaterOrValue(columnFilters.value) : updaterOrValue;
  // },

  // onGlobalFilterChange: (updaterOrValue) => {
  //   console.log("onGlobalFilterChange", updaterOrValue);
  //   globalFilter.value = typeof updaterOrValue === "function" ? updaterOrValue(globalFilter.value) : updaterOrValue;
  // },
  // onPaginationChange: (updaterOrValue) => {
  //   pagination.value = typeof updaterOrValue === "function" ? updaterOrValue(pagination.value) : updaterOrValue;
  //   console.log("onPaginationChange", pagination.value.pageIndex, pagination.value.pageSize);
  // },
  onSortingChange: (updaterOrValue) => {
    sorting.value = typeof updaterOrValue === "function" ? updaterOrValue(sorting.value) : updaterOrValue;
  },
  onColumnVisibilityChange: (updaterOrValue) => {
    columnVisibility.value = typeof updaterOrValue === "function" ? updaterOrValue(columnVisibility.value) : updaterOrValue;
  },
  onRowSelectionChange: (updaterOrValue) => {
    rowSelection.value = typeof updaterOrValue === "function" ? updaterOrValue(rowSelection.value) : updaterOrValue;
  },

  state: {
    get globalFilter() {
      return globalFilter?.value;
    },
    get sorting() {
      return sorting.value;
    },
    get columnFilters() {
      return columnFilters.value;
    },
    get columnVisibility() {
      return columnVisibility.value;
    },
    get rowSelection() {
      return rowSelection.value;
    },
    get pagination() {
      return pagination.value;
    },
  },
});

watchEffect(() => {
  setQuerySearch && route.query && setQuerySearch(route.query);
});
</script>

<style scoped></style>
