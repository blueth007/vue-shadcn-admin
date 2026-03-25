<script setup lang="ts">
import { useForm } from '@tanstack/vue-form'
import { ArrowRight, Loader2 } from "lucide-vue-next";
import { sleep, cn } from "@/lib/utils";
import { toast } from "vue-sonner";
import { Button } from "@/components/ui/button";
import { z } from 'zod'
import {
    Field,
    FieldError,
    FieldLabel,
} from '@/components/ui/field'
import { useRouter } from "vue-router";

import { Input } from "@/components/ui/input";
import { ref, type HTMLAttributes } from "vue";

const router = useRouter();
const props = defineProps<{ class?: HTMLAttributes["class"] }>();
const isLoading = ref(false);

const formSchema = z.object({
    email: z.string().trim().email('Please enter a valid email address.'),
})
const setIsLoading = (value: boolean) => {
    isLoading.value = value;
};
const form = useForm({
    defaultValues: {
        email: '',
    },
    validators: {
        onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {

        setIsLoading(true);
        // eslint-disable-next-line no-console
        console.log(value);

        toast.promise(sleep(2000), {
            loading: "Sending email...",
            success: () => {
                setIsLoading(false);
                form.reset();
                router.push("/otp");
                return `Email sent to ${value.email}`;
            },
            error: "Error",
        });
    },
})

function isInvalid(field: any) {
    return field.state.meta.isTouched && !field.state.meta.isValid
}
</script>

<template>

    <form @submit.prevent="form.handleSubmit" id="forgot-password-form" :class="cn('grid gap-2', props.class)">
        <form.Field name="email">
            <template #default="{ field }">
                <Field class="gap-2" :data-invalid="isInvalid(field)">
                    <FieldLabel :for="field.name" class="leading-none">
                        Email
                    </FieldLabel>
                    <Input :id="field.name" :name="field.name" :model-value="field.state.value"
                        :aria-invalid="isInvalid(field)" autocomplete="off" placeholder="name@example.com"
                        @blur="field.handleBlur" @input="field.handleChange($event.target.value)" />
                    <FieldError v-if="isInvalid(field)" :errors="field.state.meta.errors" />
                </Field>
            </template>

        </form.Field>
        <Button class="mt-2" :disabled="isLoading">
            Continue
            <component :is="isLoading ? Loader2 : ArrowRight" :class="isLoading ? 'animate-spin' : ''" />
        </Button>
    </form>

</template>
