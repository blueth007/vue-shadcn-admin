<script setup lang="ts">

import { ConfigProvider } from 'reka-ui'
import {  watch } from 'vue'
import { useDirection } from "@/context/direction-provider";

const { dir } = useDirection();
watch(dir, () => {
    const htmlElement = document.documentElement
    htmlElement.setAttribute('dir', dir.value)
    console.log('direction changed', dir.value);
}, { immediate: true });



</script>

<template>
    <ConfigProvider :dir="dir">
        <slot />
    </ConfigProvider>
</template>