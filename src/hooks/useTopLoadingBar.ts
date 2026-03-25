// useTopLoadingBar.ts
import { inject } from "vue";
export function useTopLoadingBar() {
  const ctx = inject<any>("topLoadingBar");
  if (!ctx) throw new Error("必须在TopLoadingBarProvider内使用");
  return {
    start: ctx.start,
    complete: ctx.complete,
    increase: ctx.increase,
    decrease: ctx.decrease,
    getProgress: ctx.getProgress,
  };
}
