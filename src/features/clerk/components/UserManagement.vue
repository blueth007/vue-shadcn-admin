<template>
    <div class="relative flex flex-1 items-center justify-center">

        <div class="  ">
            <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
                <h1 className="text-[7rem] leading-tight font-bold">401</h1>
                <span className="font-medium">Unauthorized Access</span>
                <p className="text-center text-muted-foreground">
                    You must be authenticated via Clerk<sup>
                        <LearnMore defaultOpen :triggerProps="{ class: 'relative size-6 ', }"
                            :contentProps="{ side: 'top', align: 'start', class: 'w-72' }">
                            <p> This is the same as <RouterLink to='/'
                                    class='underline decoration-dashed underline-offset-2'>
                                    '/users'
                                </RouterLink>.</p>
                            <p>You must first sign in using Clerk to access this route.</p>
                            <p>After signing in, you'll be able to sign out or delete your account via the User Profile
                                dropdown on this page.</p>

                        </LearnMore>
                    </sup><br />
                    to access this resource.
                </p>
                <div class="mt-6 flex gap-4">
                    <Button variant="outline" @click="() => history.go(-1)"> Go Back </Button>
                    <Button class="" @click="() => navigate('/clerk/sign-in')">Sign in</Button>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { useRouter } from "vue-router";
import LearnMore from "@/components/LearnMore.vue";

const history = window.history;
const navigate = useRouter().push;
</script>
