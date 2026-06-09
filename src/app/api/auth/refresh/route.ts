import prisma from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { generateAccessToken, generateRefreshToken } from "@/lib/jwt";

export async function POST(request: NextRequest) {
  try {
    let refreshToken = request.cookies.get("refreshToken")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại",
        },
        { status: 401 },
      );
    }

    const dbToken = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });
    if (!dbToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Token không hợp lệ hoặc đã bị thu hồi",
        },
        { status: 401 },
      );
    }
    if (dbToken.expiresAt < new Date()) {
      await prisma.refreshToken.delete({ where: { id: dbToken.id } });
      return NextResponse.json({
        success: false,
        message: "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại",
      });
    }

    try {
      jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!);

      const newAccessToken = generateAccessToken({
        id: dbToken.user.id,
        role: dbToken.user.role,
      });

      // Kiểm tra thời gian còn hạn của Refresh Token
      const timeRemaining = dbToken.expiresAt.getTime() - Date.now();
      const twoDaysInMs = 2 * 24 * 60 * 60 * 1000; // Ngưỡng 2 ngày
      const shouldRotate = timeRemaining < twoDaysInMs;

      let finalRefreshToken = refreshToken;

      if (shouldRotate) {
        // Gần hết hạn (dưới 2 ngày): Xoay vòng tạo Refresh Token mới (Gia hạn thêm 7 ngày)
        const newRefreshToken = generateRefreshToken({ id: dbToken.user.id });
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);

        await prisma.$transaction([
          prisma.refreshToken.delete({ where: { id: dbToken.id } }),
          prisma.refreshToken.create({
            data: {
              token: newRefreshToken,
              userId: dbToken.user.id,
              expiresAt: nextWeek,
            },
          }),
        ]);

        finalRefreshToken = newRefreshToken;
      }

      const response = NextResponse.json({
        success: true,
        message: shouldRotate
          ? "Gia hạn phiên đăng nhập thành công"
          : "Refresh token thành công",
        accessToken: newAccessToken,
      });

      // Chỉ cập nhật lại cookie khi tạo mới token (xoay vòng)
      if (shouldRotate) {
        response.cookies.set({
          name: "refreshToken",
          value: finalRefreshToken,
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60,
          path: "/",
        });
      }

      return response;
    } catch (jwtError) {
      await prisma.refreshToken.delete({ where: { id: dbToken.id } });
      return NextResponse.json(
        { success: false, message: "Token không hợp lệ hoặc đã bị thu hồi" },
        { status: 401 },
      );
    }
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Lỗi Server",
      },
      { status: 500 },
    );
  }
}
