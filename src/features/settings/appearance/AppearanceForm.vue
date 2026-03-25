<template>
  <form @submit="onSubmit" class="space-y-8">
    <FormField name="font" v-slot="{ field }">
      <FormItem>
        <FormLabel>Font</FormLabel>
        <div class="relative w-max">
          <FormControl>
            <select
              :class="
                cn(
                  buttonVariants({ variant: 'outline' }),
                  'w-50 appearance-none font-normal capitalize',
                  'dark:bg-background dark:hover:bg-background',
                )
              "
              v-bind="field"
            >
              <option v-for="font in fonts" :key="font" :value="font">
                {{ font }}
              </option>
            </select>
          </FormControl>
          <ChevronDownIcon class="absolute end-3 top-2.5 h-4 w-4 opacity-50" />
        </div>
        <FormDescription class="font-manrope"> Set the font you want to use in the dashboard. </FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>

    <FormField name="theme" v-slot="{ field }">
      <FormItem>
        <FormLabel>Theme</FormLabel>
        <FormDescription> Select the theme for the dashboard. </FormDescription>
        <FormMessage />
        <RadioGroup @update:model-value="field.onChange" :defaultValue="field.value" class="grid max-w-md grid-cols-2 gap-8 pt-2">
          <FormItem>
            <FormLabel class="[&:has([data-state=checked])>div]:border-primary">
              <FormControl>
                <RadioGroupItem value="light" class="sr-only" />
              </FormControl>
              <div class="items-center rounded-md border-2 border-muted p-1 hover:border-accent">
                <div class="space-y-2 rounded-sm bg-[#ecedef] p-2">
                  <div class="space-y-2 rounded-md bg-white p-2 shadow-xs">
                    <div class="h-2 w-20 rounded-lg bg-[#ecedef]" />
                    <div class="h-2 w-25 rounded-lg bg-[#ecedef]" />
                  </div>
                  <div class="flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs">
                    <div class="h-4 w-4 rounded-full bg-[#ecedef]" />
                    <div class="h-2 w-25 rounded-lg bg-[#ecedef]" />
                  </div>
                  <div class="flex items-center space-x-2 rounded-md bg-white p-2 shadow-xs">
                    <div class="h-4 w-4 rounded-full bg-[#ecedef]" />
                    <div class="h-2 w-25 rounded-lg bg-[#ecedef]" />
                  </div>
                </div>
              </div>
              <span class="block w-full p-2 text-center font-normal"> Light </span>
            </FormLabel>
          </FormItem>
          <FormItem>
            <FormLabel class="[&:has([data-state=checked])>div]:border-primary">
              <FormControl>
                <RadioGroupItem value="dark" class="sr-only" />
              </FormControl>
              <div class="items-center rounded-md border-2 border-muted bg-popover p-1 hover:bg-accent hover:text-accent-foreground">
                <div class="space-y-2 rounded-sm bg-slate-950 p-2">
                  <div class="space-y-2 rounded-md bg-slate-800 p-2 shadow-xs">
                    <div class="h-2 w-20 rounded-lg bg-slate-400" />
                    <div class="h-2 w-25 rounded-lg bg-slate-400" />
                  </div>
                  <div class="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-xs">
                    <div class="h-4 w-4 rounded-full bg-slate-400" />
                    <div class="h-2 w-25 rounded-lg bg-slate-400" />
                  </div>
                  <div class="flex items-center space-x-2 rounded-md bg-slate-800 p-2 shadow-xs">
                    <div class="h-4 w-4 rounded-full bg-slate-400" />
                    <div class="h-2 w-25 rounded-lg bg-slate-400" />
                  </div>
                </div>
              </div>
              <span class="block w-full p-2 text-center font-normal"> Dark </span>
            </FormLabel>
          </FormItem>
        </RadioGroup>
      </FormItem>
    </FormField>
    <Button type="submit">Update preferences</Button>
  </form>
</template>

<script setup lang="ts">
import { z } from "zod";
import { useForm } from "vee-validate";
import { ChevronDownIcon } from "lucide-vue-next";
import { toTypedSchema } from "@vee-validate/zod";
import { fonts } from "@/config/fonts";
import { showSubmittedData } from "@/lib/show-submitted-data";
import { cn } from "@/lib/utils";
import { useFont } from "@/context/font-provider";
import { useTheme } from "@/context/theme-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const appearanceFormSchema = z.object({
  theme: z.enum(["light", "dark"]),
  font: z.enum(fonts),
});
const { font, setFont } = useFont();
const { theme, setTheme } = useTheme();

type AppearanceFormValues = z.infer<typeof appearanceFormSchema>;
// This can come from your database or API.

const { handleSubmit } = useForm<AppearanceFormValues>({
  validationSchema: toTypedSchema(appearanceFormSchema),
  initialValues: {
    theme: theme.value as "light" | "dark",
    font: font.value,
  },
});

const onSubmit = handleSubmit((data) => {
  if (data.font != font.value) setFont(data.font);
  if (data.theme != theme.value) setTheme(data.theme);

  showSubmittedData(data);
});
</script>

<style scoped></style>
