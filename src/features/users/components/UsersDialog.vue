<template>
  <UsersActionDialog :open="open === 'add'" @open-change="(val) => setOpen(val)" />
  <UsersInviteDialog :open="open === 'invite'" @open-change="(val) => setOpen(val)" />
  <template v-if="currentRow">
    <UsersActionDialog :key="`user-edit-${currentRow.id}`" :open="open === 'edit'" :currentRow="currentRow" @open-change="(val) => setOpen(val)" />
    <UsersDeleteDialog
      :key="`user-delete-${currentRow.id}`"
      :open="open === 'delete'"
      :currentRow="currentRow"
      @open-change="(val) => setOpen(val)"
    />
  </template>
</template>

<script setup lang="ts">
import { inject } from "vue";
import UsersActionDialog from "./UsersActionDialog.vue";
import UsersDeleteDialog from "./UsersDeleteDialog.vue";
import UsersInviteDialog from "./UsersInviteDialog.vue";
const { open, setOpen, currentRow } = inject("usersProviderContext") as any;
</script>

<style scoped></style>
