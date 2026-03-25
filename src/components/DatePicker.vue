<script setup lang="ts">
import type { DateValue } from "@internationalized/date";
import { DateFormatter, getLocalTimeZone, today } from "@internationalized/date";

import { CalendarIcon } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const defaultPlaceholder = today(getLocalTimeZone());
// const date = ref() as Ref<DateValue>
const date = defineModel<DateValue>();

const df = new DateFormatter("en-US", {
  dateStyle: "long",
});
</script>

<template>
  <Popover v-slot="{ close }">
    <PopoverTrigger as-child>
      <Button variant="outline" :class="cn('w-60 justify-start text-left font-normal', !date && 'text-muted-foreground')">
        <CalendarIcon />
        {{ date ? df.format(date.toDate(getLocalTimeZone())) : "Pick a date" }}
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0" align="start">
      <Calendar
        v-model="date"
        weekday-format="short"
        :default-placeholder="defaultPlaceholder"
        layout="month-and-year"
        :isDateDisabled="
          (date) => {
            const today = new Date();
            // 清除时间部分，只比较日期
            const dateToCheck = new Date(date.toDate(getLocalTimeZone()));
            return dateToCheck > today;
          }
        "
        initial-focus
        @update:model-value="close"
      />
      <!-- :disabled="date && date > today(getLocalTimeZone())   " -->
    </PopoverContent>
  </Popover>
</template>
