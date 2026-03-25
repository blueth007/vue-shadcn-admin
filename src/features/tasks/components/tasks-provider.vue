<template>
  <slot></slot>
</template>

<script setup lang="ts">
import { ref, provide, type Ref, watchEffect } from "vue";
import { type Task } from "../data/schema";
import useDialogState from "@/hooks/use-dialog-state";

type TasksDialogType = "create" | "update" | "delete" | "import";
type TasksContextType = {
  open: Ref<TasksDialogType | null>;
  setOpen: (str: TasksDialogType | null) => void;
  currentRow: Ref<Task | null>;
  setCurrentRow: (task: Task | null) => void;
};

const currentRow = ref<Task | null>(null);
const { open, setOpen } = useDialogState<TasksDialogType>(null);

const setCurrentRow = (task: Task | null) => {
  currentRow.value = task;
};

watchEffect(() => {
  console.log("tasks provider open", open.value, currentRow.value);
});

provide<TasksContextType>("tasksProviderContext", {
  open,
  setOpen,
  currentRow,
  setCurrentRow,
});
</script>

<style scoped></style>
