//给登录页添加参数返回之前的跳转页面
const addSignInQueryParams = (to: any, from: any) => {
  if (Object.keys(to.query).length == 0) {
    return { path: to.path, query: { redirect: from.fullPath }, hash: to.hash };
  }
};

export default [
  {
    path: "/sign-in",
    component: () => import("@/features/auth/sign-in/index.vue"),
    beforeEnter: [addSignInQueryParams],
  },
  {
    path: "/sign-in-2",
    component: () => import("@/features/auth/sign-in/SignIn2.vue"),
    beforeEnter: [addSignInQueryParams],
  },
  {
    path: "/sign-up",
    component: () => import("@/features/auth/sign-up/index.vue"),
  },

  {
    path: "/forgot-password",
    component: () => import("@/features/auth/forgot-password/index.vue"),
  },
  {
    path: "/otp",
    component: () => import("@/features/auth/otp/index.vue"),
  },
];
