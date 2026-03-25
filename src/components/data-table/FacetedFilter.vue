<template>
  <Popover>
    <PopoverTrigger asChild>
      <Button variant="outline" size="sm" class="h-8 border-dashed">
        <PlusCircleIcon class="size-4" />
        {{ title }}
        <template v-if="selectedValues?.size > 0">
          <Separator orientation="vertical" class="mx-2 h-4" />
          <Badge variant="secondary" class="rounded-sm px-1 font-normal lg:hidden">
            {{ selectedValues.size }}
          </Badge>
          <div class="hidden space-x-1 lg:flex">
            <template v-if="selectedValues?.size > 2">
              <Badge variant="secondary" class="rounded-sm px-1 font-normal"> {{ selectedValues.size }} selected </Badge>
            </template>
            <template v-else>
              <Badge
                v-for="option in options.filter((option) => selectedValues.has(option.value))"
                variant="secondary"
                :key="option.value"
                class="rounded-sm px-1 font-normal"
              >
                {{ option.label }}
              </Badge>
            </template>
          </div>
        </template>
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-50 p-0" align="start">
      <Command>
        <CommandInput :placeholder="title" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup>
            <template v-for="option in options" :key="option.value">
              <CommandItem :value="option.value" @select="() => handleSelect(option.value)">
                <div
                  :class="
                    cn(
                      'flex size-4 items-center justify-center rounded-sm border border-primary',
                      isSelected(option.value) ? 'bg-primary text-primary-foreground' : 'opacity-50 [&_svg]:invisible',
                    )
                  "
                >
                  <CheckIcon :class="cn('h-4 w-4 text-background absolute')" />
                </div>

                <component :is="option.icon" class="size-4 text-muted-foreground" v-if="option.icon" />
                <span>{{ option.label }}</span>

                <span class="ms-auto flex h-4 w-4 items-center justify-center font-mono text-xs" v-if="facets?.get(option.value)">
                  {{ facets.get(option.value) }}
                </span>
              </CommandItem>
            </template>
          </CommandGroup>
          <template v-if="selectedValues.size">
            <CommandSeparator />
            <CommandGroup>
              <CommandItem value="" @select="handleClear" class="justify-center text-center"> Clear filters </CommandItem>
            </CommandGroup>
          </template>
        </CommandList>
      </Command>
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { CheckIcon, PlusCircleIcon, type LucideIcon } from "lucide-vue-next";
import { type Column } from "@tanstack/vue-table";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { type Task } from "@/features/tasks/data/schema";

type DataTableFacetedFilterProps<TData, TValue> = {
  column?: Column<TData, TValue>;
  title?: string;
  options: {
    label: string;
    value: string;
    icon?: LucideIcon;
  }[];
};
const props = defineProps<DataTableFacetedFilterProps<any, any>>();
const { column, title, options } = props;

const facets = computed(() => column?.getFacetedUniqueValues());

const selectedValues = computed(() => new Set(column?.getFilterValue() as string[]));

const isSelected = (value: string) => {
  return selectedValues.value.has(value);
};

const handleSelect = (value: string) => {
  if (isSelected(value)) {
    selectedValues.value.delete(value);
  } else {
    selectedValues.value.add(value);
  }
  const filterValues = Array.from(selectedValues.value);
  column?.setFilterValue(filterValues.length ? filterValues : undefined);
};

const handleClear = () => {
  selectedValues.value.clear();
  column?.setFilterValue(undefined);
};
</script>
