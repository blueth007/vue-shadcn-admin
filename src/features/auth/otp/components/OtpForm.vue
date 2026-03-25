<template>
  <form @submit="onSubmit" id="forgot-password-form" :class="cn('grid gap-2', props.class)">
    <FormField name="otp" v-slot="{ componentField }">
      <FormItem>
        <FormLabel class="sr-only">One-Time Password</FormLabel>
        <FormControl>
          <InputOTP v-bind="componentField" :maxlength="6" class="justify-between sm:[&>[data-slot='input-otp-group']>div]:w-12">
            <InputOTPGroup>
              <InputOTPSlot :index="0" />
              <InputOTPSlot :index="1" />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot :index="2" />
              <InputOTPSlot :index="3" />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot :index="4" />
              <InputOTPSlot :index="5" />
            </InputOTPGroup>
          </InputOTP>
        </FormControl>
        <FormMessage />
      </FormItem>
      <Button class="mt-2" :disabled="otp.length < 6 || isLoading"> Verify </Button>
    </FormField>
  </form>
</template>

<script setup lang="ts">
import { computed, ref, type HTMLAttributes } from "vue";
import { z } from "zod";
import { useForm } from "vee-validate";
import { useRouter } from "vue-router";
import { toTypedSchema } from "@vee-validate/zod";

import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@/components/ui/input-otp";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

import { showSubmittedData } from "@/lib/show-submitted-data";

const router = useRouter();
const isLoading = ref(false);
const props = defineProps<{ class?: HTMLAttributes["class"] }>();

const setIsLoading = (value: boolean) => {
  isLoading.value = value;
};
const formSchema = z.object({
  otp: z.string().min(6, "Please enter the 6-digit code.").max(6, "Please enter the 6-digit code."),
});

const form = useForm({
  validationSchema: toTypedSchema(formSchema),
  initialValues: {
    otp: "",
  },
});

const otp = computed(() => form.values.otp || "");
const { handleSubmit } = form;
const onSubmit = handleSubmit(async (data) => {
  setIsLoading(true);
  showSubmittedData(data);

  setTimeout(() => {
    setIsLoading(false);
    router.replace("/");
  }, 1000);
});
</script>

<style scoped></style>
