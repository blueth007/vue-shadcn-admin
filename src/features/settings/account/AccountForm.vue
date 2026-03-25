<template>
  <form @submit="onSubmit" class="space-y-8">
    <FormField name="name" v-slot="{ field }">
      <FormItem>
        <FormLabel>Name</FormLabel>
        <FormControl>
          <Input placeholder="Your name" v-bind="field" />
        </FormControl>
        <FormDescription> This is the name that will be displayed on your profile and in emails. </FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>
    <FormField v-slot="{ field }" name="dob">
      <FormItem>
        <FormLabel>Date of birth</FormLabel>
        <DatePicker v-bind="field" />
        <FormDescription> Your date of birth is used to calculate your age. </FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>

    <FormField v-slot="{ field }" name="language">
      <FormItem class="flex flex-col">
        <FormLabel> Language</FormLabel>

        <Popover>
          <PopoverTrigger asChild>
            <FormControl>
              <Button variant="outline" role="combobox" :class="cn('w-50 justify-between', !field.value && 'text-muted-foreground')">
                {{ field.value ? languages.find((language) => language.value === field.value)?.label : "Select language" }}
                <!-- <CaretSortIcon class="ms-2 h-4 w-4 shrink-0 opacity-50" /> -->
              </Button>
            </FormControl>
          </PopoverTrigger>
          <PopoverContent class="w-50 p-0">
            <Command>
              <CommandInput placeholder="Search language..." />
              <CommandEmpty>No language found.</CommandEmpty>
              <CommandGroup>
                <CommandList>
                  <CommandItem
                    v-for="language in languages"
                    :value="language.label"
                    :key="language.value"
                    @select="
                      () => {
                        field.onChange(language.value);
                      }
                    "
                  >
                    <CheckIcon :class="cn('size-4', language.value === field.value ? 'opacity-100' : 'opacity-0')" />
                    {{ language.label }}
                  </CommandItem>
                </CommandList>
              </CommandGroup>
            </Command>
          </PopoverContent>
        </Popover>
        <FormDescription> This is the language that will be used in the dashboard. </FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>

    <Button type="submit">Update account</Button>
  </form>
</template>

<script setup lang="ts">
import { z } from "zod";
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { showSubmittedData } from "@/lib/show-submitted-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BotIcon, CheckIcon } from "lucide-vue-next";
import DatePicker from "@/components/DatePicker.vue";
import { type DateValue } from "@internationalized/date";

const languages = [
  { label: "English", value: "en" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Spanish", value: "es" },
  { label: "Portuguese", value: "pt" },
  { label: "Russian", value: "ru" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Chinese", value: "zh" },
] as const;

const accountFormSchema = z.object({
  name: z
    .string()
    .min(1, "Please enter your name.")
    .min(2, "Name must be at least 2 characters.")
    .max(30, "Name must not be longer than 30 characters."),
  dob: z
    .custom<DateValue>((value) => {
      if (!value) return false;
      return true;
    }, "Please select your date of birth.")
    .transform((value) => value.toLocaleString()),
  language: z.string().min(1, "Please select a language."),
});

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(accountFormSchema),
  initialValues: {
    name: "",
  },
});

const onSubmit = handleSubmit(async (data) => {
  showSubmittedData(data);
  // resetForm();
});
</script>

<style scoped></style>
