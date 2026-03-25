<template>
  <div :class="cn('flex-1 border-t  w-full', props.class)">
    <div class="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
      <h1 class="text-[7rem] leading-tight font-bold" v-if="!minimal">500</h1>

      <span class="font-medium">Oops! Something went wrong "{{ `:')` }}"</span>
      <p class="text-center text-muted-foreground">
        We apologize for the inconvenience. <br />
        Please try again later.
      </p>

      <div class="mt-6 flex gap-4" v-if="!minimal">
        <Button variant="outline" @click="() => history.go(-1)"> Go Back </Button>
        <Button @click="() => navigate('/')">Back to Home</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRouter } from "vue-router";
import { type HTMLAttributes } from "vue";
const history = window.history;
const navigate = useRouter().push;
const props = defineProps<{ class?: HTMLAttributes["class"]; minimal?: boolean }>();
</script>

<style scoped></style>
