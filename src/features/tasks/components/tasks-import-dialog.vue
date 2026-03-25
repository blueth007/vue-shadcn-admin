<template>
  <Dialog :open="open" @update:open="handleOpen">
    <DialogContent class="gap-2 sm:max-w-sm" as-child>
      <DialogHeader class="text-start">
        <DialogTitle>Import Tasks</DialogTitle>
        <DialogDescription> Import tasks quickly from a CSV file. </DialogDescription>
      </DialogHeader>

      <form id="task-import-form" @submit="onSubmit">
        <FieldGroup>
          <VeeField name="file" v-slot="{ handleChange, errors }">
            <Field :data-invalid="!!errors.length" class="my-2" name="file">
              <FieldLabel for="file"> File </FieldLabel>
              <Input type="file" id="file" class="h-8 py-0" :aria-invalid="!!errors.length" @change="handleChange" />
              <FieldError v-if="errors.length" :errors="errors" />
            </Field>
          </VeeField>
        </FieldGroup>
      </form>

      <DialogFooter class="gap-2">
        <DialogClose asChild>
          <Button variant="outline">Close</Button>
        </DialogClose>
        <Button type="submit" form="task-import-form"> Import </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Field as VeeField } from "vee-validate";

import { Input } from "@/components/ui/input";
import { showSubmittedData } from "@/lib/show-submitted-data";

const props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
});
const formSchema = toTypedSchema(
  z.object({
    file: z
      .instanceof(File, { message: "必须选择一个文件" })
      .refine(
        (file) => {
          // 检查文件类型是否为 CSV（部分浏览器可能不设置 type）
          const isValidType = file.type === "text/csv" || file.type === "application/vnd.ms-excel";
          // 如果 type 不可靠，可以回退使用文件名扩展名判断
          const isValidExtension = file.name.endsWith(".csv");
          return isValidType || isValidExtension;
        },
        {
          message: "仅支持 CSV 文件",
        },
      )
      .refine((file) => file.size > 0, {
        message: "文件不能为空",
      }),
  }),
);

const { handleSubmit, resetForm } = useForm({
  validationSchema: formSchema,
});
const emits = defineEmits(["openChange"]);
const handleOpen = (value: boolean) => {
  emits("openChange", value);
  resetForm();
};

const onSubmit = handleSubmit((data) => {
  console.log("Form submitted!", data);
  const { file } = data;
  if (file) {
    const fileDetails = {
      name: file.name,
      size: file.size,
      type: file.type,
    };
    showSubmittedData(fileDetails, "You have imported the following file:");
  }
  handleOpen(false);
});
</script>
