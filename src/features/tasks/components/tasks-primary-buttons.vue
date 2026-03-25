<template>
  <div class="flex gap-2">
    <Button variant="outline" class="space-x-1" @click="() => setOpen('import')"> <span>Import</span> <Download :size="18" /> </Button>
    <Button class="space-x-1" @click="() => setOpen('create')"> <span>Create</span> <Plus :size="18" /> </Button>
  </div>
</template>

<script setup lang="ts">
import { Download, Plus } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { inject } from "vue";

const { setOpen } = inject("tasksProviderContext") as any;
</script>
