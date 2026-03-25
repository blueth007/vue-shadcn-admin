<template>
  <div class="relative container grid h-svh flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
    <div class="lg:p-8">
      <div class="mx-auto flex w-full flex-col justify-center space-y-2 py-8 sm:w-[480px] sm:p-8">
        <div class="mb-4 flex items-center justify-center">
          <Logo class="me-2 size-6" />
          <h1 class="text-xl font-medium">Shadcn Admin</h1>
        </div>
      </div>
      <div class="mx-auto flex w-full max-w-sm flex-col justify-center space-y-2">
        <div class="flex flex-col space-y-2 text-start">
          <h2 class="text-lg font-semibold tracking-tight">Sign in</h2>
          <p class="text-sm text-muted-foreground">
            Enter your email and password below <br />
            to log into your account
          </p>
        </div>
        <UserAuthForm />
        <p class="px-8 text-center text-sm text-muted-foreground">
          By clicking sign in, you agree to our{{ " " }}
          <a href="/terms" class="underline underline-offset-4 hover:text-primary"> Terms of Service </a>{{ " " }} and{{ " " }}
          <a href="/privacy" class="underline underline-offset-4 hover:text-primary"> Privacy Policy </a>
          .
        </p>
      </div>
    </div>

    <div
      :class="
        cn(
          'relative h-full overflow-hidden bg-muted max-lg:hidden',
          '[&>img]:absolute [&>img]:top-[15%] [&>img]:left-20 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:object-top-left [&>img]:select-none',
        )
      "
    >
      <img
        src="https://shadcn-admin.netlify.app/assets/dashboard-light-P68E3aSp.png"
        class="dark:hidden"
        width="1024"
        height="1151"
        alt="Shadcn-Admin"
      />
      <img
        src="https://shadcn-admin.netlify.app/assets/dashboard-dark-XXx_X8s4.png"
        class="hidden dark:block"
        width="1024"
        height="1138"
        alt="Shadcn-Admin"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import Logo from "@/assets/logo.svg?component";
import { cn } from "@/lib/utils";
import UserAuthForm from "./components/UserAuthForm.vue";
</script>

<style scoped></style>
