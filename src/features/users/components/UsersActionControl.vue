<template>
  <DropdownMenu :modal="false">
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" class="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
        <MoreHorizontal class="h-4 w-4" />
        <span class="sr-only">Open menu</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-40">
      <DropdownMenuItem @click="copy(user.id)"> Copy user ID </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem @click="handleControlItem('edit')">
        Edit
        <DropdownMenuShortcut><Edit class="size-4" /></DropdownMenuShortcut
      ></DropdownMenuItem>
      <DropdownMenuItem class="text-red-500!" @click="handleControlItem('delete')">
        Delete
        <DropdownMenuShortcut><Trash2 class="size-4" /></DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup lang="ts">
import { Edit, MoreHorizontal, Trash2 } from "lucide-vue-next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { type User } from "../data/schema";
import { inject } from "vue";

const props = defineProps<{ user: User }>();

const { setOpen, setCurrentRow } = inject("usersProviderContext") as any;

function copy(id: string) {
  navigator.clipboard.writeText(id);
}
const handleControlItem = (str: string) => {
  setOpen(str);
  setCurrentRow(props.user);
};
</script>
