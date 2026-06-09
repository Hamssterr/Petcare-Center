"use client";

import { useAuth } from "@/hooks/useAuth";
import { getMe } from "@/services/api/auth";
import { Command } from "lucide-react";
import React, { useEffect, useState } from "react";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setAuth, logout } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrapAuth = async () => {
      const wasLoggedIn = localStorage.getItem("isLoggedIn") === "true";
      if (!wasLoggedIn) {
        logout();
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/auth/refresh", { method: "POST" });
        const result = await res.json();

        if (result.success && result.accessToken) {
          // Gán token trước để Axios Interceptor có thể tự lấy gắn vào header
          setAuth(result.accessToken, null);

          const profileResponse = await getMe();
          const user = profileResponse.data.data;

          setAuth(result.accessToken, user);
        } else {
          localStorage.removeItem("isLoggedIn");
          logout();
        }
      } catch (error) {
        console.error("Lỗi tự động khôi phục phiên đăng nhập:", error);
        localStorage.removeItem("isLoggedIn");
        logout();
      } finally {
        setLoading(false);
      }
    };

    bootstrapAuth();
  }, [setAuth, logout]);

  // Trong lúc đang đi kiểm tra Cookie ngầm, hiển thị màn hình chờ để tránh bị giật giao diện

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background z-50">
        <div className="flex flex-col items-center space-y-4">
          {/* Icon phóng to thu nhỏ và đổi độ mờ liên tục */}
          <div className="relative p-4 animate-bounce">
            <div className="absolute inset-0 bg-primary/10 rounded-xl blur-md animate-ping duration-1000" />
            <Command className="h-12 w-12 text-primary relative z-10 animate-pulse" />
          </div>
          {/* Chữ load dạng thanh ngang tinh tế */}
          <div className="h-1 w-24 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary w-1/2 rounded-full animate-infinite-scroll" />
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
