export default {
  path: "/errors",
  name: "errors",
  component: () => import("@/features/errors/index.vue"),
  children: [
    {
      path: "unauthorized",
      component: () => import("@/features/errors/UnauthorisedError.vue"),
    },
    {
      path: "forbidden",
      component: () => import("@/features/errors/ForbiddenError.vue"),
    },
    {
      path: "not-found",
      component: () => import("@/features/errors/NotFoundError.vue"),
    },
    {
      path: "maintenance-error",
      component: () => import("@/features/errors/MaintenanceError.vue"),
    },
    {
      path: "internal-server-error",
      component: () => import("@/features/errors/GeneralError.vue"),
    },
  ],
};
