<template>
  <AuthLayout>
    <Card class="gap-4">
      <CardHeader>
        <CardTitle class="text-lg tracking-tight">Sign in</CardTitle>
        <CardDescription>
          Enter your email and password below to <br />
          log into your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <UserAuthForm :redirectTo="redirect" />
      </CardContent>
      <CardFooter>
        <p class="px-8 text-center text-sm text-muted-foreground">
          By clicking sign in, you agree to our{{ " " }}
          <a href="/terms" class="underline underline-offset-4 hover:text-primary"> Terms of Service </a>
          {{ " " }} and{{ " " }}
          <a href="/privacy" class="underline underline-offset-4 hover:text-primary"> Privacy Policy </a>
          .
        </p>
      </CardFooter>
    </Card>
  </AuthLayout>
</template>

<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import AuthLayout from "../AuthLayout.vue";
import UserAuthForm from "./components/UserAuthForm.vue";
import { useRoute } from "vue-router";

const redirect = useRoute().query.redirect as string;
//
</script>

<style scoped></style>
