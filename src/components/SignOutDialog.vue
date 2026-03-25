<script setup lang="ts">
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/modules/auth-store";
import ConfirmDialog from "@/components/ConfirmDialog.vue";

const props = defineProps({
  open: {
    type: Boolean,
  },
});
const emit = defineEmits<{
  (e: "openChange", open: boolean): void;
}>();
const router = useRouter();
const { auth } = useAuthStore();

const openChange = (value: boolean) => {
  emit("openChange", value);
};

const handleSignOut = () => {
  auth.reset();

  // 获取当前路径
  const currentPath = router.currentRoute.value.fullPath;

  // 跳转到登录页并携带 redirect 参数
  router.push({
    path: "/sign-in",
    query: { redirect: currentPath },
  });
};
</script>

<template>
  <ConfirmDialog :open="open" @openChange="openChange" confirm-text="Sign out" :destructive="true"
    @confirm="handleSignOut" class="sm:max-w-sm">
    <template #title>
      Sign out
    </template>
    <template #desc>
      Are you sure you want to sign out? You will need to sign in again to access your account
    </template>
  </ConfirmDialog>
</template>
