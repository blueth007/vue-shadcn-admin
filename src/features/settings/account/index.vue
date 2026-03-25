<template>
  <ContentSection
    title="Account"
    desc="Update your account settings. Set your preferred language and
          timezone."
  >
    <AccountForm />
  </ContentSection>
</template>

<script lang="ts" setup>
import ContentSection from "../components/ContentSection.vue";
import AccountForm from "./AccountForm.vue";
</script>
