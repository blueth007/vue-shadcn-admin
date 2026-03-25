<template>
    <div class='lg:hidden'>
        <DropdownMenu :modal="false">
            <DropdownMenuTrigger asChild>
                <Button size='icon' variant='outline' class='md:size-7'>
                    <Menu />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side='bottom' align='start'>
                <template v-for="({ title, href, isActive, disabled }) in props.links" :key="`${title}-${href}`">
                    <DropdownMenuItem asChild>
                        <router-link :to="href" :class="!isActive ? 'text-muted-foreground' : ''" :disabled="disabled">
                            {{ title }}
                        </router-link>
                    </DropdownMenuItem>

                </template>

            </DropdownMenuContent>
        </DropdownMenu>
    </div>

    <nav :class="cn('hidden items-center space-x-4 lg:flex lg:space-x-4 xl:space-x-6', props.class)" v-bind="$attrs">

        <router-link v-for="({ title, href, isActive, disabled }) in props.links" :key="`${title}-${href}`" :to="href"
            :disabled="disabled" :class="`text-sm font-medium transition-colors
            hover:text-primary ${isActive ? '' : 'text-muted-foreground'}`">
            {{ title }}
        </router-link>

    </nav>

</template>

<script setup lang="ts">
import { Menu } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'


const props = defineProps<{
    class?: string
    links?: {
        title: string
        href: string
        isActive?: boolean
        disabled?: boolean
    }[]
}>()

</script>

<style scoped></style>