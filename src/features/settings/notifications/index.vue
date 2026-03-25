<template>
  <ContentSection
      title='Notifications'
      desc='Configure how you receive notifications.'
    >
      <NotificationsForm />
    </ContentSection>
</template>

<script setup lang="ts">
import ContentSection from "../components/ContentSection.vue";
import NotificationsForm from "./NotificationsForm.vue";
</script>

<style scoped></style>
