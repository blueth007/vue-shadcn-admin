export default {
  path: "/settings",

  component: () => import("@/features/settings/index.vue"),
  children: [
    {
      path: "",
      component: () => import("@/features/settings/profile/index.vue"),
      meta: { title: "设置", icon: "setting", roles: ["admin"] },
    },
    {
      path: "account",
      component: () => import("@/features/settings/account/index.vue"),
      meta: { title: "账户设置", icon: "user", roles: ["admin"] },
    },
    {
      path: "appearance",
      component: () => import("@/features/settings/appearance/index.vue"),
      meta: { title: "外观设置", icon: "palette", roles: ["admin"] },
    },
    {
      path: "notifications",
      component: () => import("@/features/settings/notifications/index.vue"),
      meta: { title: "通知设置", icon: "bell", roles: ["admin"] },
    },
    {
      path: "display",
      component: () => import("@/features/settings/display/index.vue"),
      meta: { title: "显示设置", icon: "monitor", roles: ["admin"] },
    },
  ],
};
