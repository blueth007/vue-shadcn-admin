import { defineStore, acceptHMRUpdate } from "pinia";

export const useUserStore = defineStore("user", () => {
  return {};
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUserStore, import.meta.hot));
}
