<template>
  <div class="flex flex-1 flex-col">
    <div class="flex-none">
      <h3 class="text-lg font-medium">{{ title }}</h3>
      <p class="text-sm text-muted-foreground">{{ desc }}</p>
    </div>
    <Separator class="my-4 flex-none" />
    <div class="faded-bottom h-full w-full overflow-y-auto scroll-smooth pe-4 pb-12">
      <div class="-mx-1 px-1.5 lg:max-w-xl">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Separator } from "@/components/ui/separator";
const props = defineProps({
  title: String,
  desc: String,
});
</script>

<style scoped>
/* after:bg-linear-[180deg,
transparent_10%,
var(--background)_70%] */
.faded-bottom::after {
  background-image: linear-gradient(180deg, transparent 10%, var(--background) 75%);
}
</style>
