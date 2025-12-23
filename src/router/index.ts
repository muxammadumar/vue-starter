import {
  type RouteRecordRaw,
  createRouter,
  createWebHistory,
} from "vue-router";

import AuthLayout from "@/layout/auth.vue";
import SupportLayout from "@/layout/support.vue";
import OperatorLayout from "@/layout/operator.vue";

import LoginView from "@/views/auth/Login.vue";
import IdleLockView from "@/views/auth/IdleLock.vue";
import ForgotPasswordView from "@/views/auth/ForgotPassword.vue";
import ChangePasswordView from "@/views/auth/ChangePassword.vue";

import AppealsList from "@/views/support/appeal/List.vue";
import AppealSingle from "@/views/support/appeal/Single.vue";
import AgentsList from "@/views/support/Agents.vue";

import ActiveConsultation from "@/views/operator/Consultation.vue";
import ConsultationHistory from "@/views/operator/ConsultationHistory.vue";

import Settings from "@/views/Settings.vue";
import Profile from "@/views/Profile.vue";

import {
  authMiddleware,
  guestMiddleware,
  idleLockMiddleware,
  middlewarePipeline,
  initAuthStore,
  type Middleware,
} from "@/router/middleware";

import { useAuthStore } from "@/store/auth";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: "/support",
  },
  {
    path: "/auth",
    name: "authLayout",
    component: AuthLayout,
    redirect: "/auth/login",
    children: [
      {
        path: "login",
        name: "Login",
        component: LoginView,
        meta: { middleware: [guestMiddleware] },
      },
      {
        path: "idle-lock",
        name: "IdleLock",
        component: IdleLockView,
        // meta: { middleware: [guestMiddleware] },
      },
      {
        path: "forgot-password",
        name: "ForgotPassword",
        component: ForgotPasswordView,
        meta: { middleware: [guestMiddleware] },
      },
      {
        path: "change-password",
        name: "ChangePassword",
        component: ChangePasswordView,
        meta: { middleware: [guestMiddleware] },
      },
    ],
  },
  {
    path: "/support",
    name: "supportLayout",
    component: SupportLayout,
    redirect: "/support/appeals",
    meta: {
      middleware: [authMiddleware, idleLockMiddleware],
    },
    children: [
      {
        path: "appeals",
        name: "AppealsList",
        component: AppealsList,
        meta: {
          activeMenu: "AppealsList",
        },
      },
      {
        path: "appeals/:appealId",
        name: "AppealSingle",
        component: AppealSingle,
        meta: {
          activeMenu: "AppealsList",
        },
      },
      {
        path: "agents",
        name: "AgentsList",
        component: AgentsList,
        meta: {
          activeMenu: "AgentsList",
        },
      },

      {
        path: "settings",
        name: "Settings",
        component: Settings,
        meta: {
          activeMenu: "Settings",
        },
      },
      {
        path: "profile",
        name: "Profile",
        component: Profile,
      },
    ],
  },
  {
    path: "/operator",
    name: "operatorLayout",
    component: OperatorLayout,
    meta: {
      middleware: [authMiddleware, idleLockMiddleware],
    },
    redirect: "/operator/active-consultation",
    children: [
      {
        path: "active-consultation",
        name: "ActiveConsultation",
        component: ActiveConsultation,
        meta: {
          activeMenu: "ActiveConsultation",
        },
      },
      {
        path: "consultation-history",
        name: "ConsultationHistory",
        component: ConsultationHistory,
        meta: {
          activeMenu: "ConsultationHistory",
        },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  initAuthStore(useAuthStore());
  const middlewares = (to.meta.middleware as Middleware[]) || [];

  if (!middlewares.length) {
    return next();
  }

  const context = { to, from, next };
  return middlewarePipeline(context, middlewares);
});

router.onError((error) => {
  console.error("Router error:", error);
});

export default router;
