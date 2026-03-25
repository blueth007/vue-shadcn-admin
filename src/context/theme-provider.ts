// &#64;/composables/useTheme.ts
import { ref, type Ref, computed } from "vue";
import { getCookie, setCookie, removeCookie } from "@/lib/cookies";

type Theme = "dark" | "light" | "system";
type ResolvedTheme = Exclude<Theme, "system">;

const DEFAULT_THEME = "system";
const THEME_COOKIE_NAME = "vite-ui-theme";
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

interface ThemeProviderState {
  defaultTheme: Theme;

  theme: Ref<Theme>;
  setTheme: (theme: Theme) => void;
  applyTheme: (theme: ResolvedTheme) => void;
  resetTheme: () => void;
}
const theme = ref() as Ref<Theme>;

export function useTheme(): ThemeProviderState {
  theme.value = (getCookie(THEME_COOKIE_NAME) as Theme) || DEFAULT_THEME;

  const resolvedTheme = computed(() => {
    if (theme.value === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return theme.value as ResolvedTheme;
  });
  theme.value = resolvedTheme.value;
  const setTheme = (newTheme: Theme) => {
    setCookie(THEME_COOKIE_NAME, newTheme, THEME_COOKIE_MAX_AGE);
    theme.value = newTheme;
    console.log("Theme set to:", newTheme);
  };

  const resetTheme = () => {
    removeCookie(THEME_COOKIE_NAME);
    theme.value = DEFAULT_THEME;
  };
  const applyTheme = (currentResolvedTheme: ResolvedTheme) => {
    const root = document.documentElement;
    root.classList.remove("light", "dark"); // Remove existing theme classes
    root.classList.add(currentResolvedTheme); // Add the new theme class
  };
  return { defaultTheme: DEFAULT_THEME, theme, applyTheme, setTheme, resetTheme };
}
