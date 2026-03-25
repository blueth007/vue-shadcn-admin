<template>
    <RadioGroup class="grid w-full max-w-md grid-cols-3 gap-4" :model-value="value" :default-value="value"
        @update:modelValue="(value) => emits('valueChange', value)">
        <div v-for="item in items" :key="item.value"
            :class="cn('flex cursor-pointer flex-col justify-center group outline-none', 'transition duration-200 ease-in')">
            <RadioGroupItem :id="item.value" :value="item.value" hidden />

            <Label :for="item.value" :class="cn('relative rounded-[6px] ring-[1px] ring-border'
                , 'group-has-data-[state=checked]:shadow-2xl group-has-data-[state=checked]:ring-primary'
                , 'group-has-focus-visible:ring-2')" role='img' aria-hidden='false' :aria-label="`${item.label} option
            preview`">
                <CircleCheck v-show="value === item.value" :class="cn('size-6 fill-primary stroke-white', 'group-has-data-[state=unchecked]:hidden'
                    , 'absolute top-0 right-0 translate-x-1/2 -translate-y-1/2')" />
                <component :is="item.icon" :class="cn('h-17', !isTheme
                    && 'fill-primary stroke-primary group-has-data-[state=unchecked]:fill-muted-foreground group-has-data-[state=unchecked]:stroke-muted-foreground'
                )" aria-hidden='true' />
            </Label>
            <div className='mt-1 text-xs text-center' :id="`${item.value}-description`" aria-live='polite'>
                {{ item.label }}
            </div>

        </div>
    </RadioGroup>
</template>

<script setup lang="ts">
import { CircleCheck } from 'lucide-vue-next'
import {
    RadioGroup,
    RadioGroupItem,
} from '@/components/ui/radio-group'
import { Label } from '../ui/label'
import { cn } from '@/lib/utils'
import { type PropType } from 'vue'
import { computed } from 'vue'


const props = defineProps({
    items: {
        type: Array as PropType<{ label: string, value: string, icon: any }[]>,
        required: true
    },
    value: {
        type: String,
        required: true
    },
    isTheme: {
        type: Boolean,
        default: false
    }

})
const value = computed(() => props.value)

const emits = defineEmits(['valueChange'])



</script>

<style scoped></style>