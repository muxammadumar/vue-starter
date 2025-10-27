import { defineStore } from "pinia";
import Cookies from "js-cookie";
import { authService } from "@/services/auth";

import type { ILoginPayload, IUser, IForgotPasswordRequest } from "@/types";
import router from "@/router";

interface IAuthState {
  token: string | null;
  user: IUser | null;
}

export const useAuthStore = defineStore("auth", {
  state: (): IAuthState => ({
    token: Cookies.get("akfaadmin_access_token") || null,
    user: null,
  }),
  actions: {
    setToken(token: string) {
      this.token = token;
      Cookies.set("akfaadmin_access_token", token, { expires: 7 });
    },
    clearToken() {
      this.token = null;
      Cookies.remove("akfaadmin_access_token");
    },
    setUser(user: IUser) {
      this.user = user;
    },
    clearUser() {
      this.user = null;
    },

    async login(payload: ILoginPayload) {
      try {
        const { access_token } = await authService.login(payload);
        this.setToken(access_token);
        this.getProfile();
        router.push({ name: "Dashboard" });
        return true;
      } catch (error: any) {
        console.error("Login failed:", error);
        throw error;
      }
    },

    async getProfile() {
      try {
        const user = await authService.getProfile();
        this.setUser(user);
      } catch (error) {
        console.error("Get profile failed:", error);
        throw error;
      }
    },

    async logout() {
      try {
        await authService.logout();
      } catch (error) {
        console.warn("Logout request failed:", error);
      } finally {
        this.clearToken();
        this.clearUser();
        router.push({ name: "Login" });
      }
    },
    async forgotPassword(payload: IForgotPasswordRequest) {
      try {
        await authService.forgotPassword(payload);
      } catch (error) {
        console.error("Forgot password failed:", error);
        throw error;
      }
    },
  },
});
