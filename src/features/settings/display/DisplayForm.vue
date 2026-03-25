<template>
    <form class="space-y-8" @submit="onSubmit">
        <FormField name='items'>
            <FormItem>
                <div class='mb-4'>
                    <FormLabel class='text-base'>Sidebar</FormLabel>
                    <FormDescription>
                        Select the items you want to display in the sidebar.
                    </FormDescription>
                </div>
                <FormField name='items' :key="item.id" v-slot="{ field }" v-for="item in items">
                    <FormItem :key="item.id" class='flex flex-row items-start'>
                        <FormControl>
                            <Checkbox :model-value="field.value?.includes(item.id)" @update:model-value="(checked) => {
                                return checked
                                    ? field.onChange([...field.value, item.id])
                                    : field.onChange(
                                        field.value?.filter(
                                            (value: any) => value !== item.id
                                        )
                                    )
                            }" />
                        </FormControl>
                        <FormLabel class='font-normal'>
                            {{ item.label }}
                        </FormLabel>
                    </FormItem>
                </FormField>
                <FormMessage />
            </FormItem>
        </FormField>
        <Button type='submit'>Update display</Button>
    </form>
</template>

<script setup lang="ts">
import { z } from 'zod'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { showSubmittedData } from '@/lib/show-submitted-data'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'


const items = [
    {
        id: 'recents',
        label: 'Recents',
    },
    {
        id: 'home',
        label: 'Home',
    },
    {
        id: 'applications',
        label: 'Applications',
    },
    {
        id: 'desktop',
        label: 'Desktop',
    },
    {
        id: 'downloads',
        label: 'Downloads',
    },
    {
        id: 'documents',
        label: 'Documents',
    },
] as const

const displayFormSchema = z.object({
    items: z.array(z.string()).refine((value) => value.some((item) => item), {
        message: 'You have to select at least one item.',
    }),
})

const { handleSubmit } = useForm({
    validationSchema: toTypedSchema(displayFormSchema),
    initialValues: {
        items: ['recents', 'home'],
    },
})

const onSubmit = handleSubmit((data) => {
    showSubmittedData(data)
})
</script>

<style scoped></style>