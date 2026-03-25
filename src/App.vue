<template>
  <TopLoadingBar color="var(--muted-foreground)" :height="2" ref="refLoadingBar" :shadow="true" />
  <ThemeProvider>
    <FontProvider>
      <DirectionProvider>
        <Toaster :duration="5000" />
        <RouterView />
      </DirectionProvider>
    </FontProvider>
  </ThemeProvider>

</template>

<script setup lang="ts">
import "vue-sonner/style.css";
import ThemeProvider from "./components/layout/provider/ThemeProvider.vue";
import FontProvider from "./components/layout/provider/FontProvider.vue";
import { Toaster } from "@/components/ui/sonner";
import DirectionProvider from "./components/layout/provider/DirectionProvider.vue";
import TopLoadingBar from "./components/TopLoadingBar.vue";
import { useTemplateRef, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const refLoadingBar = useTemplateRef("refLoadingBar");
const router = useRouter();

onMounted(() => {
  router.beforeEach(() => {
    refLoadingBar.value?.start()
    refLoadingBar.value?.increase(30)
  });
  router.afterEach(() => {
    refLoadingBar.value?.increase(70)
    setTimeout(() => {
      refLoadingBar.value?.complete()
    }, 200)
  });
});

</script>
