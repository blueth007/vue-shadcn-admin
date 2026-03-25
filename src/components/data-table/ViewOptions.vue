<template>
  <DropdownMenu :modal="false">
    <DropdownMenuTrigger asChild>
      <Button variant="outline" size="sm" class="ms-auto hidden h-8 lg:flex">
        <SlidersHorizontal class="size-4" />
        View
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-37.5">
      <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
      <DropdownMenuSeparator />

      <template
        v-for="column in table.getAllColumns().filter((column) => typeof column.accessorFn !== 'undefined' && column.getCanHide())"
        :key="column.id"
      >
        <DropdownMenuCheckboxItem
          class="capitalize"
          :model-value="column.getIsVisible()"
          @update:model-value="
            (value) => {
              column.toggleVisibility(!!value);
            }
          "
        >
          {{ column.id }}
        </DropdownMenuCheckboxItem>
      </template>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup lang="ts">
import { SlidersHorizontal } from "lucide-vue-next";
import { type Table } from "@tanstack/vue-table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type DataTableViewOptionsProps<TData> = {
  table: Table<TData>;
};
const props = defineProps<DataTableViewOptionsProps<any>>();
const { table } = props;
</script>
