<template>
    <div
        class='relative container grid h-svh flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0'>
        <div class='relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-e'>
            <div class='absolute inset-0 bg-slate-500' />
            <RouterLink to='/' class='relative z-20 flex items-center text-lg font-medium'>
                <Logo class='me-2 size-6' />
                Shadcn Admin
            </RouterLink>

            <ClerkFullLogo class='relative m-auto size-96' />

            <div class='relative z-20 mt-auto'>
                <blockquote class='space-y-2'>
                    <p class='text-lg'>
                        &ldquo; Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Sint, magni debitis inventore asperiores velit! &rdquo;
                    </p>
                    <footer class='text-sm'>John Doe</footer>
                </blockquote>
            </div>
        </div>
        <div class='lg:p-8'>
            <div class='relative mx-auto flex w-full flex-col items-center justify-center gap-4'>
                <LearnMore defaultOpen :triggerProps="{ class: 'absolute -top-12 end-0 sm:end-20 size-6', }"
                    :contentProps="{ side: 'top', align: 'end', class: 'w-auto' }">
                    Welcome to the example Clerk auth page. <br />
                    Back to{{ ' ' }}
                    <RouterLink to='/' class='underline decoration-dashed underline-offset-2'>
                        Dashboard
                    </RouterLink>{{ ' ' }}
                    ?
                </LearnMore>
                <router-view />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import ClerkFullLogo from '@/assets/clerk-full-logo.svg'
import Logo from '@/assets/logo.svg?component'
import LearnMore from '@/components/LearnMore.vue'

</script>

<style scoped></style>