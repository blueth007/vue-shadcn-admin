<template>
  <div class="flex-1 border-t">
    <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
      <h1 className="text-[7rem] leading-tight font-bold">401</h1>
      <span className="font-medium">Unauthorized Access</span>
      <p className="text-center text-muted-foreground">
        Please log in with the appropriate credentials <br />
        to access this resource.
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
