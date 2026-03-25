<template>
  <BulkActionsToolbar :table="table" entityName="task">
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button variant="outline" size="icon" class="size-8" aria-label="Update status" title="Update status">
              <CircleArrowUp />
              <span class="sr-only">Update status</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Update status</p>
          </TooltipContent>
        </Tooltip>
      </DropdownMenuTrigger>

      <DropdownMenuContent :sideOffset="14">
        <DropdownMenuItem
          v-for="status in statuses"
          :key="status.value"
          :defaultValue="status.value"
          @click="() => handleBulkStatusChange(status.value)"
        >
          <component :is="status.icon" class="size-4 text-muted-foreground" v-if="status.icon" />
          {{ status.label }}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <DropdownMenu>
      <DropdownMenuTrigger>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" class="size-8" aria-label="Update priority" title="Update priority">
              <ArrowUpDown />
              <span class="sr-only">Update priority</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Update priority</p>
          </TooltipContent>
        </Tooltip>
      </DropdownMenuTrigger>

      <DropdownMenuContent :sideOffset="14">
        <DropdownMenuItem
          v-for="priority in priorities"
          :key="priority.value"
          :defaultValue="priority.value"
          @click="() => handleBulkPriorityChange(priority.value)"
        >
          <component :is="priority.icon" class="size-4 text-muted-foreground" v-if="priority.icon" />
          {{ priority.label }}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" @click="() => handleBulkExport()" class="size-8" aria-label="Export tasks" title="Export tasks">
          <Download />
          <span class="sr-only">Export tasks</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Export tasks</p>
      </TooltipContent>
    </Tooltip>

    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="destructive"
          size="icon"
          @click="() => setShowDeleteConfirm(true)"
          class="size-8"
          aria-label="Delete selected tasks"
          title="Delete selected tasks"
        >
          <Trash2 />
          <span class="sr-only">Delete selected tasks</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Delete selected tasks</p>
      </TooltipContent>
    </Tooltip>
  </BulkActionsToolbar>

  <TasksMultiDeleteDialog :open="showDeleteConfirm" @openChange="setShowDeleteConfirm" :table="table" />
</template>

<script setup lang="ts">
import { computed, ref, type PropType } from "vue";
import { type Table } from "@tanstack/vue-table";
import { Trash2, CircleArrowUp, ArrowUpDown, Download } from "lucide-vue-next";
import { toast } from "vue-sonner";
import { sleep } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DataTableBulkActions as BulkActionsToolbar } from "@/components/data-table";
import { priorities, statuses } from "../data/data";
import { type Task } from "../data/schema";
import TasksMultiDeleteDialog from "./tasks-multi-delete-dialog.vue";

const props = defineProps({
  table: {
    type: Object as PropType<Table<Task>>,
    required: true,
  },
});
const { table } = props;
const showDeleteConfirm = ref(false);

const selectedRows = computed(() => table.getFilteredSelectedRowModel().rows);
const setShowDeleteConfirm = (open: boolean) => {
  showDeleteConfirm.value = open;
};
const handleBulkStatusChange = (status: string) => {
  const selectedTasks = selectedRows.value.map((row: any) => row.original as Task);
  console.log("selectedTasks", selectedTasks);

  toast.promise(sleep(2000), {
    loading: "Updating status...",
    success: () => {
      table.resetRowSelection();
      return `Status updated to "${status}" for ${selectedTasks.length} task${selectedTasks.length > 1 ? "s" : ""}.`;
    },
    error: "Error",
  });
  table.resetRowSelection();
};

const handleBulkPriorityChange = (priority: string) => {
  const selectedTasks = selectedRows.value.map((row) => row.original as Task);
  toast.promise(sleep(2000), {
    loading: "Updating priority...",
    success: () => {
      table.resetRowSelection();
      return `Priority updated to "${priority}" for ${selectedTasks.length} task${selectedTasks.length > 1 ? "s" : ""}.`;
    },
    error: "Error",
  });
  table.resetRowSelection();
};

const handleBulkExport = () => {
  const selectedTasks = selectedRows.value.map((row) => row.original as Task);
  toast.promise(sleep(2000), {
    loading: "Exporting tasks...",
    success: () => {
      table.resetRowSelection();
      return `Exported ${selectedTasks.length} task${selectedTasks.length > 1 ? "s" : ""} to CSV.`;
    },
    error: "Error",
  });
  table.resetRowSelection();
};
</script>
