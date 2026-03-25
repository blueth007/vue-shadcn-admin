<template>
    <component :is="currentComponent" :initialValues="{ emailAddress: 'your_mail+shadcn_admin@gmail.com', }"
        :class="currentComponent === Skeleton ? 'h-120 w-100' : ''" />
</template>

<script setup lang="ts">
import { defineComponent, onMounted, shallowRef } from 'vue'
// import { SignIn } from '@clerk/vue'
import SignIn from "./CustomSingIn.vue"
import { Skeleton } from '@/components/ui/skeleton'

const currentComponent = shallowRef<any>(Skeleton)
onMounted(() => {
    currentComponent.value = SignIn
    console.log("currentComponent", currentComponent.value);
})
</script>