import {
  type RouteRecordRaw,
  createRouter,
  createWebHistory,
} from "vue-router";

import AuthLayout from "@/layout/auth.vue";
import DefaultLayout from "@/layout/default.vue";

import LoginView from "@/views/auth/Login.vue";
import IdleLockView from "@/views/auth/IdleLock.vue";
import ForgotPasswordView from "@/views/auth/ForgotPassword.vue";
import ChangePasswordView from "@/views/auth/ChangePassword.vue";

import Dashboard from "@/views/Dashboard.vue";

import AppealsList from "@/views/support/appeal/List.vue";
import AppealSingle from "@/views/support/appeal/Single.vue";

import ConsultationList from "@/views/Consultation.vue";

import MedicalContentList from "@/views/MedicalContent.vue";

import Settings from "@/views/Settings.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/auth",
    name: "authLayout",
    component: AuthLayout,
    children: [
      {
        path: "login",
        name: "Login",
        component: LoginView,
      },
      {
        path: "idle-lock",
        name: "IdleLock",
        component: IdleLockView,
      },
      {
        path: "forgot-password",
        name: "ForgotPassword",
        component: ForgotPasswordView,
      },
      {
        path: "change-password",
        name: "ChangePassword",
        component: ChangePasswordView,
      },
    ],
  },
  {
    path: "/",
    name: "defaultLayout",
    component: DefaultLayout,
    children: [
      {
        path: "/",
        name: "Dashboard",
        component: Dashboard,
        meta: { activeMenu: "Dashboard" },
      },
      {
        path: "/appeals",
        name: "AppealsList",
        component: AppealsList,
        meta: { activeMenu: "AppealsList" },
      },
      {
        path: "/appeals/:appealId",
        name: "AppealSingle",
        component: AppealSingle,
        meta: { activeMenu: "AppealsList" },
      },
      {
        path: "/consultations",
        name: "ConsultationList",
        component: ConsultationList,
        meta: { activeMenu: "ConsultationList" },
      },
      {
        path: "/medical-content",
        name: "MedicalContentList",
        component: MedicalContentList,
        meta: { activeMenu: "MedicalContentList" },
      },
      {
        path: "/settings",
        name: "Settings",
        component: Settings,
        meta: { activeMenu: "Settings" },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
