<template>
  <ConfirmDialog
    :open="open"
    :destructive="true"
    :disabled="_value.trim() !== CONFIRM_WORD"
    @openChange="(val) => emits('openChange', val)"
    @confirm="handleDelete"
  >
    <template #title>
      <span class="text-destructive">
        <AlertTriangle class="me-1 inline-block stroke-destructive" :size="18" />
        {{ " " }} Delete {{ selectedRows.length }}{{ " " }} {{ selectedRows.length > 1 ? "tasks" : "task" }}
      </span>
    </template>
    <template #desc>
      <div class="space-y-4">
        <p class="mb-2">
          Are you sure you want to delete the selected tasks? <br />
          This action cannot be undone.
        </p>

        <Label class="my-4 flex flex-col items-start gap-1.5">
          <span class="">Confirm by typing "{{ CONFIRM_WORD }}":</span>
          <Input v-model="_value" :placeholder="`Type  ${CONFIRM_WORD}  to confirm.`" />
        </Label>

        <Alert variant="destructive">
          <AlertTitle>Warning!</AlertTitle>
          <AlertDescription> Please be careful, this operation can not be rolled back. </AlertDescription>
        </Alert>
      </div>
    </template>
    <template #default></template>
    <template #confirmText>Delete</template>
  </ConfirmDialog>
</template>

<script setup lang="ts">
import { ref, type PropType } from "vue";
import { type Table } from "@tanstack/vue-table";
import { AlertTriangle } from "lucide-vue-next";
import { toast } from "vue-sonner";
import { sleep } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ConfirmDialog from "@/components/ConfirmDialog.vue";

type TaskMultiDeleteDialogProps<TData> = {
  open: boolean;
  // onOpenChange: (open: boolean) => void;
  table: Table<TData>;
};

const CONFIRM_WORD = "DELETE";

const props = defineProps({
  open: { type: Boolean, required: true },
  table: { type: Object as PropType<Table<any>>, required: true },
});
const emits = defineEmits(["openChange"]);

const { table, open } = props;

const _value = ref("");
const setValue = (val: string) => {
  _value.value = val;
};
const selectedRows = table.getFilteredSelectedRowModel().rows;

const handleDelete = () => {
  if (_value.value.trim() !== CONFIRM_WORD) {
    toast.error(`Please type "${CONFIRM_WORD}" to confirm.`);
    return;
  }

  emits("openChange", false);

  toast.promise(sleep(2000), {
    loading: "Deleting tasks...",
    success: () => {
      setValue("");
      table.resetRowSelection();
      return `Deleted ${selectedRows.length} ${selectedRows.length > 1 ? "tasks" : "task"}`;
    },
    error: "Error",
  });
};
</script>

<style scoped></style>
