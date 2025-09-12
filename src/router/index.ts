import {
  type RouteRecordRaw,
  createRouter,
  createWebHistory,
} from "vue-router";

import AuthLayout from "@/layout/auth.vue";

import LoginView from "@/views/auth/Login.vue";
import IdleLockView from "@/views/auth/IdleLock.vue";
import ForgotPasswordView from "@/views/auth/ForgotPassword.vue";
import ChangePasswordView from "@/views/auth/ChangePassword.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/auth",
    name: "authLayout",
    component: AuthLayout,
    children: [
      {
        path: "login",
        name: "loginView",
        component: LoginView,
      },
      {
        path: "idle-lock",
        name: "idleLockView",
        component: IdleLockView,
      },
      {
        path: "forgot-password",
        name: "forgotPasswordView",
        component: ForgotPasswordView,
      },
      {
        path: "change-password",
        name: "changePasswordView",
        component: ChangePasswordView,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
