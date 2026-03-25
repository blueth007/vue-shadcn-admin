<template>
  <Dialog :open="open" @update:open="(value) => emits('openChange', value)">
    <DialogContent class="sm:max-w-md">
      <DialogHeader class="text-start">
        <DialogTitle class="flex items-center gap-2"> <MailPlus /> Invite User </DialogTitle>
        <DialogDescription>
          Invite new user to join your team by sending them an email invitation. Assign a role to define their access level.
        </DialogDescription>
      </DialogHeader>
      <!-- Form  -->
      <form id="user-invite-form" @submit="onSubmit" class="space-y-4">
        <FormField v-slot="{ componentField }" name="email">
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl>
              <Input type="email" placeholder="eg: john.doe@gmail.com" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ field }" name="role">
          <FormItem>
            <FormLabel>Role</FormLabel>
            <SelectDropdown
              :defaultValue="field.value"
              @valueChange="field.onChange"
              placeholder="Select a role"
              :items="
                roles.map(({ label, value }) => ({
                  label,
                  value,
                }))
              "
            />
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField v-slot="{ componentField }" name="desc">
          <FormItem>
            <FormLabel>Desc</FormLabel>
            <FormControl>
              <Textarea class="resize-none" placeholder="Add a personal note to your invitation (optional)" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </form>
      <DialogFooter class="gap-y-2">
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <Button type="submit" form="user-invite-form"> Invite <Send /> </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { computed, type PropType } from "vue";
import { z } from "zod";
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { MailPlus, Send } from "lucide-vue-next";
import { showSubmittedData } from "@/lib/show-submitted-data";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import SelectDropdown from "@/components/SelectDropdown.vue";
import { roles } from "../data/data";

const props = defineProps({
  open: {
    type: Boolean,
    required: true,
  },
});
const open = computed(() => props.open);
const emits = defineEmits(["openChange"]);

const formSchema = z.object({
  email: z.string().trim().nonempty("Field is required").email("Must be a valid email"),
  role: z.string().min(1, "Role is required."),
  desc: z.string().optional(),
});
const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(formSchema),
});

const onSubmit = handleSubmit((data) => {
  // do something with the form data
  emits("openChange", false);
  resetForm();
  showSubmittedData(data);
});
</script>

<style scoped></style>
