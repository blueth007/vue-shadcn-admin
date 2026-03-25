<template>
  <Select v-model="defaultValue" @update:modelValue="handleValueChange">
    <SelectTrigger :disabled="disabled" :class="cn(props.class)">
      <SelectValue :placeholder="placeholder ?? 'Select'" />
    </SelectTrigger>

    <SelectContent>
      <template v-if="isPending">
        <SelectItem disabled value="loading" class="h-14">
          <div class="flex items-center justify-center gap-2">
            <Loader class="h-5 w-5 animate-spin" />
            {{ "  " }}
            Loading...
          </div>
        </SelectItem>
      </template>
      <SelectItem v-else v-for="{ label, value } in items" :key="value" :value="value">
        {{ label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>

<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "vue";
import type { AcceptableValue } from "reka-ui";

type SelectDropdownProps = {
  //   onValueChange?: (value: string) => void;
  defaultValue: string | undefined;
  placeholder?: string;
  isPending?: boolean;
  items: { label: string; value: string }[] | undefined;
  disabled?: boolean;
  class?: HTMLAttributes["class"];
  isControlled?: boolean;
};

const props = defineProps<SelectDropdownProps>();
const emits = defineEmits<{
  (e: "valueChange", value: AcceptableValue): void;
}>();
const { isControlled = false, defaultValue, isPending, items } = props;

const handleValueChange = (value: AcceptableValue) => {
  emits("valueChange", value);
};
</script>

<style scoped></style>
