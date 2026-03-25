import { createWebHistory, createRouter } from "vue-router";
import AuthenticatedLayout from "@/components/layout/AuthenticatedLayout.vue";

import errors from "./routes/errors";
import settings from "./routes/settings";
import clerk from "./routes/clerk";
import auth from "./routes/auth";

const routes = [
  {
    path: "/",
    component: AuthenticatedLayout,
    children: [
      {
        path: "",
        component: () => import("@/features/dashboard/index.vue"),
      },
      {
        path: "/tasks",
        component: () => import("@/features/tasks/index.vue"),
      },
      {
        path: "/apps",
        component: () => import("@/features/apps/index.vue"),
      },
      {
        path: "/chats",
        component: () => import("@/features/chats/index.vue"),
      },
      {
        path: "/users",
        component: () => import("@/features/users/index.vue"),
      },
      {
        path: "help-center",
        component: () => import("@/components/ComingSoon.vue"),
      },
      errors,
      settings,

      {
        path: "/clerk/user-management",
        component: () =>
          import("@/features/clerk/components/UserManagement.vue"),
      },
    ],
  },
  ...auth,
  clerk,
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/features/errors/NotFoundError.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.beforeEach((to, from, next) => {
  next();
});

router.afterEach((to, from, next) => {});

export default router;
