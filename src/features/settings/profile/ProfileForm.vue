<template>
  <form @submit="onSubmit" class="space-y-8" id="profile-form">
    <FormField name="username" v-slot="{ field }">
      <FormItem>
        <FormLabel>Username</FormLabel>
        <FormControl>
          <Input placeholder="shadcn" v-bind="field" />
        </FormControl>
        <FormDescription>
          This is your public display name. It can be your real name or a pseudonym. You can only change this once every
          30 days.
        </FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>
    <FormField v-slot="{ field }" name="email">
      <FormItem>
        <FormLabel>Email</FormLabel>
        <Select @update:model-value="field.onChange" :model-value="field.value">
          <FormControl>
            <SelectTrigger>
              <SelectValue placeholder="Select a verified email to display" />
            </SelectTrigger>
          </FormControl>
          <SelectContent>
            <SelectItem value="m@example.com">m@example.com</SelectItem>
            <SelectItem value="m@google.com">m@google.com</SelectItem>
            <SelectItem value="m@support.com">m@support.com</SelectItem>
          </SelectContent>
        </Select>
        <FormDescription> You can manage verified email addresses in your{{ " " }} <RouterLink to="/">email settings
          </RouterLink>. </FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>

    <FormField v-slot="{ field }" name="bio">
      <FormItem>
        <FormLabel>Bio</FormLabel>
        <FormControl>
          <Textarea v-bind="field" :default-value="field.value" placeholder="Tell us a little bit about yourself"
            class="resize-none" />
        </FormControl>
        <FormDescription> You can <span>@mention</span> other users and organizations to link to them.
        </FormDescription>
        <FormMessage />
      </FormItem>
    </FormField>

    <div>
      <FormField v-for="(field, index) in fields" :key="field.key" v-slot="{ field: fieldProps }"
        :name="`urls.${index}.url`">
        <FormItem>
          <FormLabel :class="cn(index !== 0 && 'sr-only')"> URLs </FormLabel>
          <FormDescription :class="cn(index !== 0 && 'sr-only')"> Add links to your website, blog, or social media
            profiles. </FormDescription>
          <FormControl :class="cn(index !== 0 && 'mt-1.5')">
            <!-- <Input :id="`form-vee-array-email-${index}`" v-bind="fieldProps" /> -->
            <InputGroup>
              <InputGroupInput :id="`form-vee-array-email-${index}`" v-bind="fieldProps" :model-value="fieldProps.value"
                placeholder="https://shadcn.com" />
              <InputGroupAddon v-if="fields.length > 1" align="inline-end">
                <InputGroupButton type="button" variant="ghost" size="icon-xs" :aria-label="`Remove email ${index + 1}`"
                  @click="remove(index)">
                  <X />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <Button type="button" variant="outline" size="sm" class="mt-2" @click="() => push({ url: '' })"> Add URL </Button>
    </div>
    <Button type="submit" form="profile-form">Update profile</Button>
  </form>
</template>

<script setup lang="ts">
import { z } from "zod";
import { toTypedSchema } from "@vee-validate/zod";
import { useFieldArray, useForm } from "vee-validate";
import { showSubmittedData } from "@/lib/show-submitted-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  FormControl, FormDescription,
  FormField, FormItem, FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { X } from "lucide-vue-next";

const profileFormSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters.")
    .max(30, "Username must not be longer than 30 characters."),
  email: z.string().email("Please enter a valid email."),
  bio: z.string().max(160).min(4),
  urls: z
    .array(
      z.object({
        url: z.string().url("Please enter a valid URL."),
      }),
    )
    .optional(),
});

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(profileFormSchema),
  initialValues: {
    bio: "I own a computer.",
    urls: [{ url: "https://shadcn.com" }, { url: "http://twitter.com/shadcn" }],
  },
});
const { remove, push, fields } = useFieldArray("urls");

const onSubmit = handleSubmit(async (data) => {
  showSubmittedData(data);
  resetForm();
});
</script>

<style scoped></style>
