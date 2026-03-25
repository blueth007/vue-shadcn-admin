<template>
  <form @submit="onSubmit" id="forgot-password-form" :class="cn('grid gap-2', props.class)">
    <FormField name="email" v-slot="{ componentField }">
      <FormItem>
        <FormLabel>Email</FormLabel>
        <FormControl>
          <Input placeholder="name@example.com" v-bind="componentField" />
        </FormControl>
        <FormMessage />
      </FormItem>
      <Button class="mt-2" :disabled="isLoading">
        Continue
        <component :is="isLoading ? Loader2 : ArrowRight" :class="isLoading ? 'animate-spin' : ''" />
      </Button>
    </FormField>
  </form>
</template>

<script setup lang="ts">
import { ref, type HTMLAttributes } from "vue";
import { z } from "zod";
import { useForm } from "vee-validate";
import { useRouter } from "vue-router";
import { toTypedSchema } from "@vee-validate/zod";
import { ArrowRight, Loader2 } from "lucide-vue-next";
import { toast } from "vue-sonner";
import { sleep, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const router = useRouter();
const isLoading = ref(false);
const props = defineProps<{ class?: HTMLAttributes["class"] }>();

const setIsLoading = (value: boolean) => {
  isLoading.value = value;
};
const formSchema = z.object({
  email: z.string().trim().nonempty("Field is required").email("Must be a valid email"),
});

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(formSchema),
  initialValues: {
    email: "",
  },
});
const onSubmit = handleSubmit(async (data) => {
  setIsLoading(true);
  // eslint-disable-next-line no-console
  console.log(data);

  toast.promise(sleep(2000), {
    loading: "Sending email...",
    success: () => {
      setIsLoading(false);
      resetForm;
      router.push("/otp");
      return `Email sent to ${data.email}`;
    },
    error: "Error",
  });
});
</script>

<style scoped></style>
