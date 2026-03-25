<template>
    <component :is="currentComponent" :class="currentComponent === Skeleton ? 'h-120 w-100' : ''" />
</template>

<script setup lang="ts">
import { onMounted, shallowRef } from 'vue'
// import { SignUp } from '@clerk/vue'
import SignUp from "./CustomSignUp.vue"
import { Skeleton } from '@/components/ui/skeleton'

const currentComponent = shallowRef<any>(Skeleton)
onMounted(() => {
    currentComponent.value = SignUp
})
</script>

<style scoped></style>