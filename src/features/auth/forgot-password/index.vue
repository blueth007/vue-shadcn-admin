<template>
  <AuthLayout>
    <Card class="gap-4">
      <CardHeader>
        <CardTitle class="text-lg tracking-tight"> Forgot Password </CardTitle>
        <CardDescription>
          Enter your registered email and <br />
          we will send you a link to reset your password.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ForgotPasswordForm />
      </CardContent>
      <CardFooter>
        <p class="mx-auto px-8 text-center text-sm text-balance text-muted-foreground">
          Don't have an account?{{ " " }}
          <RouterLink to="/sign-up" class="underline underline-offset-4 hover:text-primary"> Sign up </RouterLink>
          .
        </p>
      </CardFooter>
    </Card>
  </AuthLayout>
</template>

<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import AuthLayout from "../AuthLayout.vue";
import ForgotPasswordForm from "./components/ForgotPasswordForm-2.vue";
</script>
