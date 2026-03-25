<template>
    <Sheet>
        <SheetTrigger asChild>
            <Button size='icon' variant='ghost' aria-label='Open theme settings'
                aria-describedby='config-drawer-description' class='rounded-full'>
                <Settings aria-hidden='true' />
            </Button>
        </SheetTrigger>
        <SheetContent class='flex flex-col' :side="direction">
            <SheetHeader class='pb-0 text-start'>
                <SheetTitle>Theme Settings</SheetTitle>
                <SheetDescription>
                    Adjust the appearance and layout to suit your preferences.
                </SheetDescription>
            </SheetHeader>
            <div class='space-y-6 overflow-y-auto px-4'>
                <ThemeConfig />
                <SidebarConfig />
                <LayoutConfig />
                <DirConfig />
            </div>
            <SheetFooter class='gap-2'>
                <Button variant='destructive' @click="handleReset" aria-label='Reset all settings to default values'>
                    Reset
                </Button>
            </SheetFooter>
        </SheetContent>
    </Sheet>
</template>

<script setup lang="ts">

import { Button } from './ui/button';
import { Settings } from 'lucide-vue-next';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from './ui/sheet';
import ThemeConfig from './config/ThemeConfig.vue';
import SidebarConfig from './config/SidebarConfig.vue';
import LayoutConfig from './config/LayoutConfig.vue';
import DirConfig from './config/DirConfig.vue';

// 控制左右侧抽屉
import { useDirection } from "@/context/direction-provider";
import { useSidebar } from "./ui/sidebar";
import { useTheme } from "@/context/theme-provider";
import { useLayout } from "@/context/layout-provider";
import { computed } from 'vue';
const { dir } = useDirection();
const direction = computed(() => dir.value === 'ltr' ? 'right' : 'left');

const { setOpen } = useSidebar()
const { resetDir } = useDirection()
const { resetTheme } = useTheme()
const { resetLayout } = useLayout()


const handleReset = () => {
    console.log('Reset all settings to default values');
    setOpen(true)
    resetDir()
    resetTheme()
    resetLayout()

};

</script>

<style scoped></style>