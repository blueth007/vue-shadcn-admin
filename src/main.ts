import { createApp } from "vue";
import store from "./store/index.ts";
import "./style.css";
import App from "./App.vue";
import router from "./router/index.ts";

// import { clerkPlugin } from "@clerk/vue";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

createApp(App)
  .use(router)
  .use(store)
  // .use(clerkPlugin, { publishableKey: PUBLISHABLE_KEY })
  .mount("#app");
