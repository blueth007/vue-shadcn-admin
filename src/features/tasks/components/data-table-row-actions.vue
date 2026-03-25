<template>
  <DropdownMenu :modal="false">
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" class="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
        <Ellipsis class="h-4 w-4" />
        <span class="sr-only">Open menu</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-40">
      <DropdownMenuItem
        @click="
          () => {
            setCurrentRow(task);
            setOpen('update');
          }
        "
      >
        Edit
      </DropdownMenuItem>
      <DropdownMenuItem disabled>Make a copy</DropdownMenuItem>
      <DropdownMenuItem disabled>Favorite</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>Labels</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuRadioGroup v-model="selectLabel">
            <DropdownMenuRadioItem v-for="label in labels" :key="label.value" :value="label.value">
              {{ label.label }}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        @click="
          () => {
            setCurrentRow(task);
            setOpen('delete');
          }
        "
      >
        Delete
        <DropdownMenuShortcut>
          <Trash2 :size="16" />
        </DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup lang="ts">
import { inject, ref } from "vue";
import { type Row } from "@tanstack/vue-table";
import { Trash2, Ellipsis } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { labels } from "../data/data";
import { taskSchema } from "../data/schema";
// import { useTasks } from './tasks-provider'
import { type Task } from "../data/schema";

type DataTableRowActionsProps<TData> = {
  row: Row<TData>;
};
interface TasksProviderContext {
  setOpen: (type: string) => void;
  setCurrentRow: (task: Task) => void;
  // other properties...
}
const props = defineProps<DataTableRowActionsProps<any>>();
const { row } = props;
const task = taskSchema.parse(row.original);
const { setOpen, setCurrentRow } = inject("tasksProviderContext") as TasksProviderContext;
const selectLabel = ref(task.label);
</script>

<style scoped></style>
