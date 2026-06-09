import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useAuthStore } from "@/store/useAuthStore";

const http = axios.create({
  baseURL: "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Gọi API refresh bằng fetch thô (KHÔNG dùng `http`) để tránh kích hoạt
 * lại request interceptor → tránh vòng lặp vô tận.
 */
async function callRefreshApi(): Promise<string | null> {
  try {
    const res = await fetch("/api/auth/refresh", { method: "POST" });
    const result = await res.json();
    if (result.success && result.accessToken) {
      return result.accessToken;
    }
    return null;
  } catch {
    return null;
  }
}

function isTokenExpiringSoon(token: string, thresholdSeconds = 60): boolean {
  try {
    const decoded = jwtDecode<{ exp: number }>(token);
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp - currentTime < thresholdSeconds;
  } catch {
    return true; // Không decode được → coi như hết hạn
  }
}

// Cờ chống race condition khi nhiều request cùng muốn refresh
let isRefreshing = false;
let refreshSubscribers: Array<(token: string | null) => void> = [];

function notifySubscribers(token: string | null) {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
}

// ─────────────────────────────────────────────────────────────────────────────
// Request Interceptor: Gắn token + Chủ động refresh khi còn dưới 60 giây
// ─────────────────────────────────────────────────────────────────────────────
http.interceptors.request.use(
  async (config) => {
    const authStore = useAuthStore.getState();
    let token = authStore.accessToken;

    if (token && isTokenExpiringSoon(token)) {
      if (!isRefreshing) {
        isRefreshing = true;
        const newToken = await callRefreshApi();

        if (newToken) {
          authStore.setAuth(newToken, authStore.user);
          notifySubscribers(newToken);
          token = newToken;
        } else {
          // Refresh thất bại → đăng xuất
          localStorage.removeItem("isLoggedIn");
          authStore.logout();
          notifySubscribers(null);
        }
        isRefreshing = false;
      } else {
        // Có request khác đang refresh → chờ kết quả
        token = await new Promise<string | null>((resolve) => {
          refreshSubscribers.push(resolve);
        });
      }
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ─────────────────────────────────────────────────────────────────────────────
// Response Interceptor: Phục hồi khi Server trả 401 (token hết hạn đột ngột)
// ─────────────────────────────────────────────────────────────────────────────
http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if ((status === 401 || status === 403) && !originalRequest._retry) {
      originalRequest._retry = true;

      const newToken = await callRefreshApi();

      if (newToken) {
        useAuthStore.getState().setAuth(newToken, useAuthStore.getState().user);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return http(originalRequest); // Gửi lại request gốc với token mới
      } else {
        // Refresh thất bại → phiên hết hạn hoàn toàn
        localStorage.removeItem("isLoggedIn");
        useAuthStore.getState().logout();
        return Promise.reject(
          new Error("Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại."),
        );
      }
    }

    const customErrorMsg =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.";
    return Promise.reject(new Error(customErrorMsg));
  },
);

export default http;
