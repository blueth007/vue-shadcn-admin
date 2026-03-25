<template>
  <div class="flex-1 border-t">
    <div class="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
      <h1 class="text-[7rem] leading-tight font-bold">403</h1>
      <span class="font-medium">Access Forbidden</span>
      <p class="text-center text-muted-foreground">
        You don't have necessary permission <br />
        to view this resource.
      </p>
      <div class="mt-6 flex gap-4">
        <Button variant="outline" @click="() => history.go(-1)"> Go Back </Button>
        <Button @click="() => navigate('/')">Back to Home</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useRouter } from "vue-router";

const history = window.history;
const navigate = useRouter().push;
</script>

<style scoped></style>
