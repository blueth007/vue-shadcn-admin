<template>
    <div>
        <SectionTitle title='Theme' :showReset="theme !== defaultTheme" @reset="() => setTheme(defaultTheme)" />
        <RadioGroupList :items="themeOptions" :value="theme" @valueChange="(value) => setTheme(value as any)" isTheme />
        <div id='theme-description' class='sr-only'>
            Choose between system preference, light mode, or dark mode
        </div>
    </div>
</template>

<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'
import { useTheme } from '@/context/theme-provider'
import IconThemeSystem from "@/assets/custom/icon-theme-system.svg?component"
import IconThemeLight from "@/assets/custom/icon-theme-light.svg?component"
import IconThemeDark from "@/assets/custom/icon-theme-dark.svg?component"
import RadioGroupList from './RadioGroupList.vue'

const themeOptions = [
    {
        value: 'system',
        label: 'System',
        icon: IconThemeSystem,
    },
    {
        value: 'light',
        label: 'Light',
        icon: IconThemeLight,
    },
    {
        value: 'dark',
        label: 'Dark',
        icon: IconThemeDark,
    },
]

const { defaultTheme, theme, setTheme } = useTheme()
</script>

<style scoped></style>