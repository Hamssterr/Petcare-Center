import { NextRequest, NextResponse } from "next/server";
import * as jose from "jose";

export async function authProtected(request: NextRequest) {
  const authHeader = request.headers.get("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { success: false, message: "Truy cập bị từ chối: Thiếu token bảo mật" },
      { status: 401 },
    );
  }

  const token = authHeader.split(" ")[1];
  try {
    const secret = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET);
    const { payload } = await jose.jwtVerify(token, secret);

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-user-id", payload.id as string);
    requestHeaders.set("x-user-role", payload.role as string);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Token không hợp lệ hoặc đã hết hạn" },
      { status: 403 },
    );
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method;

  // 1. Danh sách các API public không cần kiểm tra accessToken (Bypass)
  const publicRoutes = [
    { path: "/api/auth/login", methods: ["POST"] },
    { path: "/api/auth/refresh", methods: ["POST"] },
    { path: "/api/auth/logout", methods: ["POST"] },
    { path: "/api/users", methods: ["GET"] },
    { path: "/api/weather", methods: ["GET"] },
    // "/api/weather"  <-- ví dụ API thời tiết công khai
  ];

  const isPublic = publicRoutes.some((route) => {
    // Chuẩn hóa: loại bỏ tất cả dấu gạch chéo dư thừa ở cuối (nếu có) để thống nhất định dạng
    const cleanPathname = pathname.replace(/\/+$/, "") || "/";
    const cleanRoutePath = route.path.replace(/\/+$/, "") || "/";

    // Khớp chính xác (ví dụ: /api/users và /api/users/)
    // HOẶC khớp là cấp con trực tiếp (ví dụ: /api/users/123 bắt đầu bằng /api/users/)
    const isPathMatch =
      cleanPathname === cleanRoutePath ||
      cleanPathname.startsWith(cleanRoutePath + "/");

    const isMethodMath = route.methods.includes(method);

    return isPathMatch && isMethodMath;
  });

  if (isPublic) {
    return NextResponse.next();
  }

  return authProtected(request);
}

export const config = {
  // Chỉ chạy middleware đối với các request bắt đầu bằng /api/
  matcher: ["/api/:path*"],
};
