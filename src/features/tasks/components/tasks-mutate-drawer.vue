<template>
  <Sheet :open="open" @update:open="onOpenChange">
    <SheetContent class="flex flex-col" :side="direction">
      <SheetHeader class="text-start">
        <SheetTitle>{{ isUpdate ? "Update" : "Create" }} Task</SheetTitle>
        <SheetDescription>
          {{ isUpdate ? "Update the task by providing necessary info." : "Add a new task by providing necessary info."
          }} Click save when you&apos;re
          done.
        </SheetDescription>
      </SheetHeader>

      <form @submit="onSubmit" id="tasks-form" class="flex-1 space-y-6 overflow-y-auto px-4">
        <VeeField v-slot="{ field, errors }" name="title">
          <Field :data-invalid="!!errors.length">
            <FieldLabel for="task-form-title">Title</FieldLabel>
            <Input id="task-form-title" v-model="field.value" v-bind="field" placeholder="Enter a title"
              autocomplete="off" :aria-invalid="!!errors.length" />
            <FieldError v-if="errors.length" :errors="errors" />
          </Field>
        </VeeField>
        <VeeField v-slot="{ field, errors }" name="status">
          <Field :data-invalid="!!errors.length">
            <FieldLabel for="task-form-status"> status </FieldLabel>
            <SelectDropdown :defaultValue="field.value" @valueChange="field.onChange" placeholder="Select dropdown"
              :items="[
                { label: 'In Progress', value: 'in progress' },
                { label: 'Backlog', value: 'backlog' },
                { label: 'Todo', value: 'todo' },
                { label: 'Canceled', value: 'canceled' },
                { label: 'Done', value: 'done' },
              ]"></SelectDropdown>

            <FieldError v-if="errors.length" :errors="errors" />
          </Field>
        </VeeField>
        <VeeField v-slot="{ field, errors }" name="label">
          <Field :data-invalid="!!errors.length">
            <FieldLabel for="task-form-label"> label </FieldLabel>
            <RadioGroup @update:modelValue="field.onChange" :defaultValue="field.value" class="flex flex-col space-y-1">
              <div class="flex items-center space-x-2">
                <RadioGroupItem id="documentation" value="documentation" />
                <Label class="font-normal" for="documentation">Documentation</Label>
              </div>

              <div class="flex items-center space-x-2">
                <RadioGroupItem id="feature" value="feature" />
                <Label class="font-normal" for="feature">Feature</Label>
              </div>
              <div class="flex items-center space-x-2">
                <RadioGroupItem id="bug" value="bug" />
                <Label class="font-normal" for="bug">Bug</Label>
              </div>
            </RadioGroup>
            <FieldError v-if="errors.length" :errors="errors" />
          </Field>
        </VeeField>
        <VeeField v-slot="{ field, errors }" name="priority">
          <Field :data-invalid="!!errors.length">
            <FieldLabel for="task-form-priority"> priority </FieldLabel>
            <RadioGroup @update:modelValue="field.onChange" :defaultValue="field.value" class="flex flex-col space-y-1">
              <div class="flex items-center space-x-2">
                <RadioGroupItem id="hight" value="hight" />
                <Label class="font-normal" for="hight">High</Label>
              </div>

              <div class="flex items-center space-x-2">
                <RadioGroupItem id="medium" value="medium" />
                <Label class="font-normal" for="medium">Medium</Label>
              </div>
              <div class="flex items-center space-x-2">
                <RadioGroupItem id="low" value="low" />
                <Label class="font-normal" for="low">Low</Label>
              </div>
            </RadioGroup>
            <FieldError v-if="errors.length" :errors="errors" />
          </Field>
        </VeeField>
      </form>

      <SheetFooter class="gap-2">
        <SheetClose asChild>
          <Button variant="outline">Close</Button>
        </SheetClose>
        <Button form="tasks-form" type="submit"> Save changes </Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>

<script setup lang="ts">
import { z } from "zod";
import { toTypedSchema } from "@vee-validate/zod";
import { useForm, Form, Field as VeeField } from "vee-validate";
import { Label } from "@/components/ui/label";
import { showSubmittedData } from "@/lib/show-submitted-data";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import SelectDropdown from "@/components/SelectDropdown.vue";
import { type Task } from "../data/schema";
import { computed, watchEffect } from "vue";

type TaskMutateDrawerProps = {
  open: boolean;
  currentRow?: Task;
};
const { open, currentRow } = defineProps<TaskMutateDrawerProps>();
const emits = defineEmits<{
  (e: "openChange", open: boolean): void;
}>();

const isUpdate = computed(() => !!currentRow);
import { useDirection } from "@/context/direction-provider";
const { dir } = useDirection();
const direction = computed(() => dir.value === 'ltr' ? 'right' : 'left');



const formSchema = z.object({
  title: z.string().min(1, "Title is required."),
  status: z.string().min(1, "Please select a status."),
  label: z.string().min(1, "Please select a label."),
  priority: z.string().min(1, "Please choose a priority."),
});

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(formSchema),
  initialValues: currentRow ?? {
    title: "",
    status: "",
    label: "",
    priority: "",
  },
});

const onOpenChange = (open: boolean) => {
  emits("openChange", open);
  resetForm();
};

const onSubmit = handleSubmit((data) => {
  // do something with the form data
  onOpenChange(false);

  showSubmittedData(data);
});
watchEffect(() => {
  console.log("tasks mutate drawer open", open, currentRow);
});
</script>
