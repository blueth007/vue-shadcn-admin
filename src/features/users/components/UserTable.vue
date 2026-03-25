<template>
  <div class="max-sm:has-[div[role='toolbar']]:mb-16 flex flex-1 flex-col gap-4">
    <FilterTableOption :table="table" />
    <div class="overflow-hidden rounded-md border">
      <Table class="min-w-xl">

        <TableHeader>
          <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
            <TableHead v-for="header in headerGroup.headers" :key="header.id">
              <FlexRender v-if="!header.isPlaceholder" :render="header.column.columnDef.header"
                :props="header.getContext()" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="table.getRowModel().rows?.length">
            <template v-for="row in table.getRowModel().rows" :key="row.id">
              <TableRow :data-state="row.getIsSelected() && 'selected'">
                <TableCell v-for="cell in row.getVisibleCells()" :key="cell.id">
                  <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
                </TableCell>
              </TableRow>
              <TableRow v-if="row.getIsExpanded()">
                <TableCell :colspan="row.getAllCells().length">
                  {{ JSON.stringify(row.original) }}
                </TableCell>
              </TableRow>
            </template>
          </template>

          <TableRow v-else>
            <TableCell :colspan="columns.length" class="h-24 text-center"> No results. </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
    <DataTablePagination :table="table" class="mt-auto" />
  </div>
</template>

<script setup lang="ts">
import type { ColumnFiltersState, ExpandedState, PaginationState, SortingState, VisibilityState } from "@tanstack/vue-table";
import {
  FlexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
} from "@tanstack/vue-table";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { ref } from "vue";
import { useRouter } from "vue-router";

import { valueUpdater } from "@/lib/utils";
import { columns } from "../data/user-columns";
import { users } from "../data/users";
import FilterTableOption from "./UsersFilterTableOption.vue";
import { DataTablePagination } from "@/components/data-table";

const router = useRouter();
const sorting = ref<SortingState>([]);
const columnFilters = ref<ColumnFiltersState>([]);
const columnVisibility = ref<VisibilityState>({});
const rowSelection = ref({});
const expanded = ref<ExpandedState>({});
const pagination = ref<PaginationState>({ pageIndex: 0, pageSize: 10 });

const table = useVueTable({
  data: users,
  columns,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  getExpandedRowModel: getExpandedRowModel(),
  onSortingChange: (updaterOrValue) => valueUpdater(updaterOrValue, sorting),
  onColumnFiltersChange: (updaterOrValue) => valueUpdater(updaterOrValue, columnFilters),
  onColumnVisibilityChange: (updaterOrValue) => valueUpdater(updaterOrValue, columnVisibility),
  onRowSelectionChange: (updaterOrValue) => valueUpdater(updaterOrValue, rowSelection),
  onExpandedChange: (updaterOrValue) => valueUpdater(updaterOrValue, expanded),
  onPaginationChange: (updaterOrValue) => {
    const next = (pagination.value = typeof updaterOrValue === "function" ? updaterOrValue(pagination.value) : updaterOrValue);
    const nextPage = next.pageIndex + 1;
    const nextPageSize = next.pageSize;
    //把过滤和分页信息传递到路由
    const filteredObj = columnFilters.value.reduce((acc, curr) => ({ ...acc, [curr.id]: curr.value }), {});
    const page = nextPage > 1 ? { page: nextPage, pageSize: nextPageSize } : {};
    router.push({
      query: {
        ...filteredObj,
        ...page,
      },
    });
  },
  state: {
    get sorting() {
      return sorting.value;
    },
    get pagination() {
      return pagination.value;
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
    get expanded() {
      return expanded.value;
    },
  },
});
</script>

<style scoped></style>
