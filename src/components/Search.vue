<script setup lang="ts">
import { Search as SearchIcon } from "lucide-vue-next"; // 使用 lucide-vue-next
import { cn } from "@/lib/utils"; // 假设你有类似的 class 工具函数
import { Button } from "./ui/button"; // 替换为你自己的 Button 组件
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import CommandMenu from "./CommandMenu.vue";
import { useSearch } from "@/context/search-provider";

const { open, setOpen } = useSearch();

const props = defineProps({
  class: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "Search",
  },
  title: {
    type: String,
    default: "Command Palette",
  },
  description: {
    type: String,
    default: "Search for a command to run...",
  },
});

const updateOpen = (value: boolean) => {
  setOpen(value);
};
</script>

<template>
  <Dialog modal @update:open="updateOpen" :open="open">
    <DialogTrigger as-child>
      <Button
        variant="outline"
        :class="
          cn(
            'group relative h-8 w-full flex-1 justify-start rounded-md bg-muted/25 text-sm font-normal text-muted-foreground shadow-none hover:bg-accent sm:w-40 sm:pe-12 md:flex-none lg:w-52 xl:w-64',
            props.class,
          )
        "
        @click="setOpen(true)"
      >
        <SearchIcon aria-hidden="true" class="absolute start-1.5 top-1/2 -translate-y-1/2 size-4" />
        <span class="ms-4">{{ placeholder }}</span>
        <kbd
          class="pointer-events-none absolute end-[0.3rem] top-[0.3rem] hidden h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 select-none group-hover:bg-accent sm:flex"
        >
          <span class="text-xs">⌘</span>K
        </kbd>
      </Button>
    </DialogTrigger>
    <DialogContent class="overflow-hidden p-0">
      <DialogHeader class="sr-only">
        <DialogTitle>{{ title }}</DialogTitle>
        <DialogDescription>{{ description }}</DialogDescription>
      </DialogHeader>
      <CommandMenu />
    </DialogContent>
  </Dialog>
</template>
