<template>
  <slot></slot>
</template>

<script setup lang="ts">
import { watchEffect } from "vue";
import { useFont } from "@/context/font-provider";

const { font, applyFont } = useFont();

watchEffect(() => {
  applyFont(font.value);
});
</script>

<style scoped></style>
