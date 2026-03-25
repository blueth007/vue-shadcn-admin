<template>
  <div v-if="!column.getCanSort()">{{ title }}</div>
  <div :class="cn('flex items-center space-x-2', props.class)" v-else>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" class="h-8 data-[state=open]:bg-accent">
          <span>{{ title }}</span>

          <component
            :is="column.getIsSorted() === 'desc' ? ArrowDownIcon : column.getIsSorted() === 'asc' ? ArrowUpIcon : ChevronsUpDown"
            class="ms-2 h-4 w-4"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem @click="() => column.toggleSorting(false)">
          <ArrowUpIcon class="size-3.5 text-muted-foreground/70" />
          Asc
        </DropdownMenuItem>
        <DropdownMenuItem @click="() => column.toggleSorting(true)">
          <ArrowDownIcon class="size-3.5 text-muted-foreground/70" />
          Desc
        </DropdownMenuItem>

        <template v-if="column.getCanHide()">
          <DropdownMenuSeparator />
          <DropdownMenuItem @click="() => column.toggleVisibility(false)">
            <EyeOffIcon class="size-3.5 text-muted-foreground/70" />
            Hide
          </DropdownMenuItem></template
        >
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { type Column } from "@tanstack/vue-table";
import { ArrowDownIcon, ArrowUpIcon, EyeOffIcon, ChevronsUpDown } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

type DataTableColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;

  class?: HTMLAttributes["class"];
};

const props = defineProps<{
  column: Column<any, unknown>;
  title: string;
  class?: HTMLAttributes["class"];
}>();
</script>

<style scoped></style>
