<template>
  <Dialog :open="open" @update:open="handleOpen">
    <DialogContent class="sm:max-w-lg">
      <DialogHeader class="text-start">
        <DialogTitle>{{ isEdit ? "Edit User" : "Add New User" }}</DialogTitle>
        <DialogDescription>
          {{ isEdit ? "Update the user here. " : "Create new user here. " }}
          Click save when you&apos;re done.
        </DialogDescription>
      </DialogHeader>
      <div class="h-105 w-[calc(100%+0.75rem)] overflow-y-auto py-1 pe-3">
        <form @submit="onSubmit" id="user-form" class="space-y-4 px-0.5">
          <FormField v-slot="{ componentField }" name="firstName">
            <FormItem>
              <FormLabel>First Name</FormLabel>
              <FormControl>
                <Input autoComplete="off" placeholder="John" v-bind="componentField" />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
          <FormField v-slot="{ componentField }" name="lastName">
            <FormItem>
              <FormLabel>Last Name</FormLabel>
              <FormControl>
                <Input autoComplete="off" placeholder="doe" v-bind="componentField" />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
          <FormField v-slot="{ componentField }" name="username">
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input autoComplete="off" placeholder="john_doe" v-bind="componentField" />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
          <FormField v-slot="{ componentField }" name="email">
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input autoComplete="off" placeholder="john.doe@gmail.com" v-bind="componentField" />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
          <FormField v-slot="{ componentField }" name="phoneNumber">
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input autoComplete="off" placeholder="+1234567890" v-bind="componentField" />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
          <FormField v-slot="{ field }" name="role">
            <FormItem>
              <FormLabel>Role</FormLabel>
              <FormControl>
                <SelectDropdown
                  :defaultValue="field.value"
                  @valueChange="field.onChange"
                  placeholder="Select dropdown"
                  :items="
                    roles.map(({ label, value }) => ({
                      label,
                      value,
                    }))
                  "
                />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
          <FormField v-slot="{ componentField }" name="password">
            <FormItem class="">
              <FormLabel>Password</FormLabel>
              <FormControl>
                <PasswordInput placeholder="e.g., S3cur3P@ssw0rd" v-bind="componentField" />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
          <FormField v-slot="{ componentField }" name="confirmPassword">
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <PasswordInput placeholder="********" v-bind="componentField" />
              </FormControl>
              <FormMessage class="col-span-4 col-start-3" />
            </FormItem>
          </FormField>
        </form>
      </div>
      <DialogFooter>
        <Button type="submit" form="user-form"> Save changes </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { computed, type PropType } from "vue";
import { z } from "zod";
import { showSubmittedData } from "@/lib/show-submitted-data";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/PasswordInput.vue";
import SelectDropdown from "@/components/SelectDropdown.vue";
import { roles } from "../data/data";
import { type User } from "../data/schema";

import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";

const props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
  currentRow: {
    type: Object as PropType<User>,
  },
});

const emits = defineEmits(["openChange"]);
const { currentRow } = props;
const open = computed(() => props.open);
const isEdit = computed(() => !!currentRow);

const formSchema = z
  .object({
    firstName: z.string().min(1, "First Name is required."),
    lastName: z.string().min(1, "Last Name is required."),
    username: z.string().min(1, "Username is required."),
    phoneNumber: z.string().min(1, "Phone number is required."),
    email: z.string().trim().nonempty("Field is required").email("Must be a valid email"),
    password: z.string().transform((pwd) => pwd.trim()),
    role: z.string().min(1, "Role is required."),
    confirmPassword: z.string().transform((pwd) => pwd.trim()),
    isEdit: z.boolean(),
  })
  .refine(
    (data) => {
      if (data.isEdit && !data.password) return true;
      return data.password.length > 0;
    },
    {
      message: "Password is required.",
      path: ["password"],
    },
  )
  .refine(
    ({ isEdit, password }) => {
      if (isEdit && !password) return true;
      return password.length >= 8;
    },
    {
      message: "Password must be at least 8 characters long.",
      path: ["password"],
    },
  )
  .refine(
    ({ isEdit, password }) => {
      if (isEdit && !password) return true;
      return /[a-z]/.test(password);
    },
    {
      message: "Password must contain at least one lowercase letter.",
      path: ["password"],
    },
  )
  .refine(
    ({ isEdit, password }) => {
      if (isEdit && !password) return true;
      return /\d/.test(password);
    },
    {
      message: "Password must contain at least one number.",
      path: ["password"],
    },
  )
  .refine(
    ({ isEdit, password, confirmPassword }) => {
      if (isEdit && !password) return true;
      return password === confirmPassword;
    },
    {
      message: "Passwords don't match.",
      path: ["confirmPassword"],
    },
  );

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(formSchema),
  initialValues: isEdit.value
    ? {
        ...currentRow,
        password: "",
        confirmPassword: "",
        isEdit: true,
      }
    : {
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        role: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
        isEdit: false,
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

const handleOpen = (value: boolean) => {
  emits("openChange", value);
  // onOpenChange(value);
};
</script>

<style scoped>
#user-form [data-slot="form-item"] {
  grid-template-columns: repeat(6, minmax(0px, 1fr));
}
#user-form [data-slot="form-label"] {
  grid-column: span 2 / span 2;
}
#user-form [data-slot="form-control"] {
  grid-column: span 4 / span 4;
}
</style>
