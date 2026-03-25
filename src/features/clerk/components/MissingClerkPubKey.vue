<template>
    <AuthenticatedLayout>
        <div class='bg-background h-16 flex justify-between p-4'>
            <SidebarTrigger variant='outline' class='scale-125 sm:scale-100' />
            <div class='space-x-4'>
                <ThemeSwitch />
                <ConfigDrawer />
            </div>
        </div>
        <Main class='flex flex-col items-center justify-start'>
            <div class='max-w-2xl'>
                <Alert>
                    <Key class='size-4' />
                    <AlertTitle>No Publishable Key Found!</AlertTitle>
                    <AlertDescription>
                        <p class='text-balance'>
                            You need to generate a publishable key from Clerk and put it
                            inside the <code :code="codeBlock">.env</code> file.
                        </p>
                    </AlertDescription>
                </Alert>

                <h1 class='mt-4 text-2xl font-bold'>Set your Clerk API key</h1>
                <div class='mt-4 flex flex-col gap-y-4 text-foreground/75'>
                    <ol class='list-inside list-decimal space-y-1.5'>
                        <li>
                            In the{{ ' ' }}
                            <a href='https://go.clerk.com/GttUAaK' target='_blank'
                                class='underline decoration-dashed underline-offset-4 hover:decoration-solid'>
                                Clerk
                                <sup>
                                    <ExternalLink class='inline-block size-4' />
                                </sup>
                            </a>{{ ' ' }}
                            Dashboard, navigate to the API keys page.
                        </li>
                        <li>
                            In the <strong>Quick Copy</strong> section, copy your Clerk
                            Publishable Key.
                        </li>
                        <li>
                            Rename <code :code="codeBlock">.env.example</code> to{' '}
                            <code :code="codeBlock">.env</code>
                        </li>
                        <li>
                            Paste your key into your <code :code="codeBlock">.env</code>{' '}
                            file.
                        </li>
                    </ol>
                    <p>The final result should resemble the following:</p>

                    <div class='@container space-y-2 rounded-md bg-slate-800 px-3 py-3 text-sm text-slate-200'>
                        <span class='ps-1'>.env</span>
                        <pre class='overflow-auto overscroll-x-contain rounded bg-slate-950 px-2 py-1 text-xs'>
                <code>
                  <span class='before:text-slate-400 md:before:pe-2 md:before:content-["1."]'>
                    VITE_CLERK_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
                  </span>
                </code>
              </pre>
                    </div>
                </div>

                <Separator class='my-4 w-full' />

                <Alert>
                    <AlertTitle>Clerk Integration is Optional</AlertTitle>
                    <AlertDescription>
                        <p class='text-balance'>
                            The Clerk integration lives entirely inside{' '}
                            <code :code="codeBlock">src/routes/clerk</code>. If you plan
                            to use Clerk as your auth service, you might want to place{' '}
                            <code :code="codeBlock">ClerkProvider</code> at the root
                            route.
                        </p>
                        <p>
                            However, if you don't plan to use Clerk, you can safely remove
                            this directory and related dependency_{' '}
                            <code :code="codeBlock">@clerk/clerk-react</code>.
                        </p>
                        <p class='mt-2 text-sm'>
                            This setup is modular by design and won't affect the rest of the
                            application.
                        </p>
                    </AlertDescription>
                </Alert>
            </div>
        </Main>
    </AuthenticatedLayout>
</template>

<script setup lang="ts">
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import ConfigDrawer from '@/components/ConfigDrawer.vue'
import AuthenticatedLayout from '@/components/layout/AuthenticatedLayout.vue'
import Main from '@/components/layout/Main.vue'
import ThemeSwitch from '@/components/ThemeSwitch.vue'


const codeBlock =
    'bg-foreground/10 rounded-sm py-0.5 px-1 text-xs text-foreground font-bold'

</script>

<style scoped></style>