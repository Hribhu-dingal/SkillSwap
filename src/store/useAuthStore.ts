"use client";

import { create } from "zustand";
import {
  completeProfileApi,
  getProfile,
  loginUser,
  logoutApi,
  refreshTokenApi,
  registerUser,
} from "@/services/auth.service";
import {
  LoginPayload,
  RegisterPayload,
  User,
} from "@/typescript/type/auth.type";
import { deleteCookie, getCookie, setCookie } from "cookies-next";
import { toast } from "sonner";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;

  registerUser: (data: RegisterPayload) => Promise<any>;
  login: (data: LoginPayload) => Promise<any>;
  completeProfile:(data: FormData) => Promise<any>;
  logout: () => Promise<void>;
  fetchProfile: () => Promise<void>;
  refreshAccessToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  loading: false,
  error: null,
  isAuthenticated: false,

  registerUser: async (data) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("password", data.password);

      if (data.image) {
        formData.append("image", data.image);
      }

      const response = await registerUser(formData);

      set({ loading: false, error: null });

      return response;
    } catch (error: any) {
      set({ loading: false, error: "Failed to register" });
      throw error.response?.data || error;
    }
  },

  login: async (data) => {
    set({ loading: true, error: null });
    try {
      const response = await loginUser(data);

      setCookie("accessToken", response.accessToken, {
        maxAge: 15*60,
        path: "/",
      });
      setCookie("refreshToken", response.refreshToken, {
        maxAge: 24 * 7 * 60 * 60,
        path: "/",
      });
      setCookie("role", response.role);
      setCookie("user", response.user);

      set({
        user: response.user,
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
        loading: false,
        error: null,
      });

      return response;
    } catch (error: any) {
      set({ loading: false, error: "Failed to Login" });
      throw error.response?.data || error;
    }
  },

  completeProfile: async (formData) => {
  set({ loading: true, error: null });

  try {

    const response = await completeProfileApi(formData);

    set({
      user: response.user,
      loading: false,
      error: null,
      isAuthenticated: true,
    });

    return response;

  } catch (error: any) {

    set({
      loading: false,
      error: "Failed to complete profile",
    });

    throw error.response?.data || error;
  }
},

fetchProfile: async () => {
  try {
    const token = getCookie("accessToken");

    if (!token || typeof token !== "string") {
      return;
    }

    const response = await getProfile();

    set({
      user: response.user,
      accessToken: token,
      isAuthenticated: true,
      loading: false,
      error: null,
    });

  } catch (error) {
    console.log("PROFILE ERROR:", error);

    set({
      user: null,
      isAuthenticated: false,
      loading: false,
    });
  }
},

  refreshAccessToken: async () => {
    try {
      const refreshToken = getCookie("refreshToken");

      if (!refreshToken || typeof refreshToken !== "string") return;

      const response = await refreshTokenApi(refreshToken);

      setCookie("accessToken", response.accessToken);

      set({
        accessToken: response.accessToken,
      });
    } catch (error) {
      console.log(error);
      get().logout();
    }
  },

  logout: async () => {
    try {
      const refreshToken = getCookie("refreshToken");

      if (refreshToken && typeof refreshToken === "string") {
        await logoutApi(refreshToken);
      }

      deleteCookie("accessToken");
      deleteCookie("refreshToken");
      deleteCookie("role");
      deleteCookie("user");

      set({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
      });  
      window.location.href = "/login";
    } catch (error) {
      set({ error: "Failed to logout" });
      toast.error("Failed to logout")
      console.log(error);
    }
  },
}));
