export default {
    path: "/clerk",
    component: () => import("@/features/clerk/index.vue"),
    redirect: "/clerk/sign-in",
    children: [
      {
        path: "sign-in",
        component: () => import("@/features/clerk/components/SignIn.vue"),
      },
      {
        path: "sign-up",
        component: () => import("@/features/clerk/components/SignUp.vue"),
      },
    ],
  }