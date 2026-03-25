<script setup lang="ts">
import { useRouter, } from "vue-router";
import { ArrowRight, ChevronRight, Laptop, Moon, Sun } from "lucide-vue-next";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { sidebarData } from "./layout/data/sidebar-data";
import { ScrollArea } from "./ui/scroll-area";
import { useSearch } from '@/context/search-provider';
import { cn } from "@/lib/utils";

const { setOpen } = useSearch();
const router = useRouter();

const handleSelect = (value: string) => {
    router.push(value);
    setOpen(false);
};

</script>

<template>
    <Command
        class="**:data-[slot=command-input-wrapper]:h-12  **:data-[slot=command-group-heading]:px-2 **:data-[slot=command-group-heading]]:py-1.5 **:data-[slot=command-group-heading]:text-xs **:data-[slot=command-group-heading]:font-medium **:data-[slot=command-group-heading]:text-muted-foreground **:data-[slot=command-group]:px-2"
        :highlightOnHover="true">
        <CommandInput placeholder="Type a command or search..." class="h-10" />
        <CommandList>
            <ScrollArea type="hover" class="h-72 pe-1">
                <CommandEmpty>No results found.</CommandEmpty>
                <template v-for="group in sidebarData.navGroups" :key="group.title">
                    <CommandGroup :heading="group.title">
                        <template v-for="(navItem, i) in group.items" :key="`${navItem.url} - ${i}`">
                            <template v-if="!navItem.items">
                                <CommandItem :value="navItem.title" @select="handleSelect(navItem.url as string)"
                                    :class="cn('py-3 px-2 ')">
                                    <div class="flex size-4 items-center justify-center">
                                        <ArrowRight class="size-5 text-muted-foreground/80" />
                                    </div>
                                    {{ navItem.title }}
                                </CommandItem>
                            </template>
                            <template v-if="navItem.items">
                                <CommandItem v-for="(subItems, i) in navItem.items" :class="cn('py-3 px-2 ')"
                                    :key="`${navItem.title + '-' + subItems.url} - ${i}`"
                                    :value="navItem.title + '-' + subItems.url"
                                    @select="handleSelect(subItems.url as string)">
                                    <div class="flex size-4 items-center justify-center">
                                        <ArrowRight class="size-5 text-muted-foreground/80" />
                                    </div>
                                    {{ navItem.title }}
                                    <ChevronRight />
                                    {{ subItems.title }}
                                </CommandItem>
                            </template>
                        </template>
                    </CommandGroup>
                </template>
            </ScrollArea>
        </CommandList>
    </Command>
</template>