// stores/auth-store.js
import { defineStore } from "pinia";
import { getCookie, setCookie, removeCookie } from "@/lib/cookies";
import { ref } from "vue";

const ACCESS_TOKEN = "thisisjustarandomstring";

interface AuthUser {
  accountNo: string;
  email: string;
  role: string[];
  exp: number;
}

interface AuthState {
  auth: {
    user: AuthUser | null;
    setUser: (user: AuthUser | null) => void;
    accessToken: string;
    setAccessToken: (accessToken: string) => void;
    resetAccessToken: () => void;
    reset: () => void;
  };
}

export const useAuthStore = defineStore("auth", () => {
  const auth = ref<AuthState["auth"]>({
    user: null,
    setUser: (user: AuthUser | null) => {
      auth.value.user = user;
    },
    accessToken: getCookie(ACCESS_TOKEN) ? (getCookie(ACCESS_TOKEN) as string) : "",
    setAccessToken: (accessToken: string) => {
      setCookie(ACCESS_TOKEN, accessToken);
      auth.value.accessToken = accessToken;
    },
    resetAccessToken: () => {
      removeCookie(ACCESS_TOKEN);
      auth.value.accessToken = "";
    },
    reset: () => {
      auth.value.user = null;
      auth.value.accessToken = "";
      removeCookie(ACCESS_TOKEN);
    },
  });
  return { auth };
});
