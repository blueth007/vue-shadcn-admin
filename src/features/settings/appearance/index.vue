<template>
    <ContentSection
      title='Appearance'
      desc='Customize the appearance of the app. Automatically switch between day
          and night themes.'
    >
      <AppearanceForm />
    </ContentSection>
</template>

<script setup lang="ts">
import ContentSection from "../components/ContentSection.vue";
import AppearanceForm from "./AppearanceForm.vue";
</script>

<style scoped></style>
