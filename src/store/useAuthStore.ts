import { AuthState } from "@/types/auth";
import { create } from "zustand";

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  user: null,
  setAuth: (token, user) => set({ accessToken: token, user: user }),
  logout: () => set({ accessToken: null, user: null }),
  isAuthenticated: () => {
    return !!get().accessToken;
  },
}));
