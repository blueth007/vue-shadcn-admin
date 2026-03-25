<template>
  <div :class="cn('relative rounded-md', props.class)">
    <input
      :type="showPassword ? 'text' : 'password'"
      :placeholder="props.placeholder"
      class="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
      :disabled="disabled"
    />
    <Button
      type="button"
      size="icon"
      variant="ghost"
      :disabled="disabled"
      :class="cn('absolute end-1 top-1/2 h-6 w-6 -translate-y-1/2 rounded-md text-muted-foreground')"
      @click="setShowPassword"
    >
      <component :is="showPassword ? Eye : EyeOff" :size="18" />
    </Button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Eye, EyeOff } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import type { HTMLAttributes } from "vue";
const props = defineProps<{
  class?: HTMLAttributes["class"];
  placeholder?: string;
  disabled?: boolean;
}>();

const showPassword = ref(false);
const setShowPassword = () => {
  showPassword.value = !showPassword.value;
};
</script>
