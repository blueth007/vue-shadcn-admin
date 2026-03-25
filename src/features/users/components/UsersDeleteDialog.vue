<template>
  <ConfirmDialog
    v-if="currentRow"
    :open="open"
    :disabled="userValue.trim() !== currentRow.username"
    @openChange="(val) => emits('openChange', val)"
    @confirm="handleDelete"
  >
    <template #title>
      <span class="text-destructive">
        <AlertTriangle class="me-1 inline-block stroke-destructive" :size="18" />{{ " " }}
        Delete User
      </span>
    </template>
    <template #desc>
      <div class="space-y-4">
        <p class="mb-2">
          Are you sure you want to delete{{ " " }} <span class="font-bold">{{ currentRow.username }}</span
          >?
          <br />
          This action will permanently remove the user with the role of{' '}
          <span class="font-bold"> {{ currentRow.role.toUpperCase() }} </span>{{ " " }}
          from the system. This cannot be undone.
        </p>

        <Label class="my-2">
          Username:
          <Input :model-value="userValue" @input="(e: any) => setUserValue(e.target.value)" placeholder="Enter username to confirm deletion." />
        </Label>

        <Alert variant="destructive">
          <AlertTitle>Warning!</AlertTitle>
          <AlertDescription> Please be careful, this operation can not be rolled back. </AlertDescription>
        </Alert>
      </div>
    </template>
  </ConfirmDialog>
</template>

<script setup lang="ts">
import { ref, type PropType, computed } from "vue";
import { AlertTriangle } from "lucide-vue-next";
import { showSubmittedData } from "@/lib/show-submitted-data";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ConfirmDialog from "@/components/ConfirmDialog.vue";
import { type User } from "../data/schema";

const props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
  currentRow: {
    type: Object as PropType<User>,
  },
});

const emits = defineEmits(["openChange"]);
const userValue = ref("");
const { currentRow } = props;
const open = computed(() => props.open);

const setUserValue = (value: string) => {
  userValue.value = value;
};
const handleDelete = () => {
  if (userValue.value.trim() !== currentRow?.username) return;

  emits("openChange", false);
  showSubmittedData(currentRow, "The following user has been deleted:");
};
</script>
