<template>
  <Form {...form}>
    <form :class="cn('grid gap-3', props.class)" @submit="onSubmit">
      <FormField name="email" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input placeholder="name@example.com" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField name="password" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Password</FormLabel>
          <FormControl>
            <PasswordInput placeholder="********" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField name="confirmPassword" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Confirm Password</FormLabel>
          <FormControl>
            <PasswordInput placeholder="********" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <Button class="mt-2" :disabled="isLoading"> Create Account </Button>

      <div class="relative my-2">
        <div class="absolute inset-0 flex items-center">
          <span class="w-full border-t" />
        </div>
        <div class="relative flex justify-center text-xs uppercase">
          <span class="bg-background px-2 text-muted-foreground"> Or continue with </span>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <Button variant="outline" class="w-full" type="button" :disabled="isLoading">
          <IconGithub class="size-4" /> GitHub
          <!--  -->
        </Button>
        <Button variant="outline" class="w-full" type="button" :disabled="isLoading">
          <IconFacebook class="size-4" />
          Facebook
          <!--  -->
        </Button>
      </div>
    </form>
  </Form>
</template>

<script setup lang="ts">
import allIcons from "@/assets/brand-icons";
import { cn } from "@/lib/utils";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/PasswordInput.vue";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";

const props = defineProps<{
  class?: string;
  isLoading?: boolean;
}>();

const { IconFacebook, IconGithub } = allIcons;
const formSchema = toTypedSchema(
  z.object({
    username: z.string().min(2).max(50),
    password: z.string().min(6).max(13),
    confirmPassword: z.string().min(6).max(13),
  }),
);
const form = useForm({
  validationSchema: formSchema,
  initialValues: {
    username: "",
    password: "",
    confirmPassword: "",
  },
});
const onSubmit = form.handleSubmit((values) => {
  console.log("Form submitted!", values);
});
</script>

<style scoped></style>
