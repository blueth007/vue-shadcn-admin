<template>
  <template v-if="currentRow">
    <TasksMutateDrawer
      key="`task-update-${currentRow.id}`"
      :currentRow="currentRow"
      :open="open === 'update'"
      @openChange="handleCurrentRowOpenChange"
    />

    <ConfirmDialog
      key="task-delete"
      destructive
      class="max-w-md"
      :open="open === 'delete'"
      @openChange="handleCurrentRowOpenChange"
      @confirm="
        () => {
          handleCurrentRowOpenChange(false);
          showSubmittedData(currentRow, 'The following task has been deleted:');
        }
      "
      confirmText="Delete"
    >
      <template #title> Delete this task: {{ currentRow.id }}? </template>
      <template #desc>
        You are about to delete a task with the ID
        <strong>{{ currentRow.id }}</strong
        >. <br />
        This action cannot be undone.
      </template>
    </ConfirmDialog>
  </template>

  <TasksMutateDrawer key="task-create" :open="open === 'create'" @openChange="() => setOpen('create')" />

  <TasksImportDialog key="tasks-import" :open="open === 'import'" @openChange="() => setOpen('import')" />
</template>

<script setup lang="ts">
import { inject } from "vue";
import { showSubmittedData } from "@/lib/show-submitted-data";
import ConfirmDialog from "@/components/ConfirmDialog.vue";
import TasksImportDialog from "./tasks-import-dialog.vue";
import TasksMutateDrawer from "./tasks-mutate-drawer.vue";

const { open, setOpen, currentRow, setCurrentRow } = inject("tasksProviderContext") as any;

const handleCurrentRowOpenChange = (value: boolean) => {
  setOpen(value);

  setTimeout(() => {
    setCurrentRow(null);
  }, 500);
};
</script>
