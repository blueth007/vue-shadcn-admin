<template>
  <div class="p-1 md:hidden">
    <Select v-model="val" @update:modelValue="handleSelect">
      <SelectTrigger class="h-12 sm:w-48">
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem :key="item.href" :value="item.href" v-for="item in items">
          <div class="flex gap-x-4 px-2 py-1">
            <span class="scale-125">
              <component :is="item.icon" />
            </span>
            <span class="text-md">{{ item.title }}</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  </div>

  <ScrollArea orientation="horizontal" class="hidden w-full min-w-40 bg-background px-1 py-2 md:block">
    <nav :class="cn('flex space-x-2 py-1 lg:flex-col lg:space-y-1 lg:space-x-0', props.class)">
      <RouterLink
        v-for="item in items"
        :key="item.href"
        :to="item.href"
        :class="
          cn(
            buttonVariants({ variant: 'ghost' }),
            pathname === item.href ? 'bg-muted hover:bg-accent' : 'hover:bg-accent hover:underline',
            'justify-start',
          )
        "
      >
        <span class="me-2">
          <component :is="item.icon" />
        </span>
        {{ item.title }}
      </RouterLink>
    </nav>
  </ScrollArea>
</template>

<script setup lang="ts">
import { computed, ref, type HTMLAttributes } from "vue";
import { useRouter, useRoute } from "vue-router";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-vue-next";
import { buttonVariants } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { AcceptableValue } from "reka-ui";

type Item = {
  href: string;
  title: string;
  icon: LucideIcon;
};
const props = defineProps<{
  items: Item[];
  class?: HTMLAttributes["class"];
}>();

const router = useRouter();
const route = useRoute();
const pathname = computed(() => route.path);
const val = ref();

const handleSelect = (e: AcceptableValue) => {
  val.value = e;
  router.push(e as string);
};
</script>

<style scoped></style>
