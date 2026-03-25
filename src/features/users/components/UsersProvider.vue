<template>
  <slot></slot>
</template>

<script setup lang="ts">
import { provide, ref } from "vue";
import type { User } from "../data/schema";
import { valueUpdater } from "@/lib/utils";
import useDialogState from "@/hooks/use-dialog-state";
import type { Updater } from "@tanstack/vue-table";

const { open, setOpen } = useDialogState();

const currentRow = ref<User | null>();

const setCurrentRow = (updaterOrValue: Updater<User>) => {
  valueUpdater(updaterOrValue, currentRow);
  if (!open.value) currentRow.value = null;
};

provide("usersProviderContext", {
  open,
  setOpen,
  currentRow,
  setCurrentRow,
});
</script>

<style scoped></style>
