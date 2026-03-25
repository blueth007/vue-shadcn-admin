import { ref, onMounted, onUnmounted } from "vue";
const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const isMobile = ref<boolean | undefined>();

  const setIsMobile = (val: boolean | undefined) => {
    isMobile.value = val;
  };
  const onChange = () => {
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
  };
  const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
  onMounted(() => {
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
  });
  onUnmounted(() => {
    mql.removeEventListener("change", onChange);
  });
}
