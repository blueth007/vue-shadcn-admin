<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
const props = defineProps<{
  open: boolean;  
  // openChange: (open: boolean) => void
  disabled?: boolean;
  cancelBtnText?: string;
  confirmText?: string;
  destructive?: boolean;
  isLoading?: boolean;
  class?: HTMLAttributes["class"];
}>();
const emit = defineEmits<{
  (e: "openChange", open: boolean): void;
  (e: "confirm"): void;
}>();
const handleConfirm = () => {
  emit("confirm");
};
</script>

<template>
  <AlertDialog :open="open">
    <AlertDialogContent :class="cn(props.class)">
      <AlertDialogHeader class="text-start">
        <AlertDialogTitle>
          <slot name="title"> title </slot>
        </AlertDialogTitle>
        <AlertDialogDescription>
          <slot name="desc"> desc </slot>
        </AlertDialogDescription>
      </AlertDialogHeader>
      <slot />
      <AlertDialogFooter>
        <AlertDialogCancel @click="emit('openChange', false)">
          {{ cancelBtnText ?? "Cancel" }}
        </AlertDialogCancel>
        <Button :variant="destructive ? 'destructive' : 'default'" @click="handleConfirm" :disabled="disabled || isLoading">
          <slot name="confirmText">{{ confirmText ?? "Continue" }}</slot>
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
