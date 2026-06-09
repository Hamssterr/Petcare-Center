import prisma from "@/lib/db";
import { Role, User } from "@/types/user";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { error } from "console";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: { id: String(id) },
      omit: {
        password: true,
      },
    });
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Không tìm thấy người dùng",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Đã lấy thông tin người dùng thành công",
      data: user,
    });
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

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { email, password, name, role } = body;

    const existingUser = await prisma.user.findUnique({
      where: { id: id },
      omit: { password: true },
    });
    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Không tìm thấy người dùng",
        },
        { status: 404 },
      );
    }

    if (email && email !== existingUser.email) {
      const emailExisting = await prisma.user.findUnique({
        where: { email: email },
      });
      if (emailExisting) {
        return NextResponse.json(
          {
            success: false,
            message: "Email đã được sữ dụng bởi người khác",
          },
          { status: 400 },
        );
      }
    }

    const userUpdateData: Partial<User> = {};

    if (email) userUpdateData.email = email;
    if (password) userUpdateData.password = password;
    if (name) userUpdateData.name = name;
    if (role) userUpdateData.role = role as Role;

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      userUpdateData.password = hashedPassword;
    }

    const userUpdate = await prisma.user.update({
      where: { id: id },
      data: userUpdateData,
      omit: {
        password: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Cập nhật thông tin người dùng thành công",
      data: userUpdate,
    });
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

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const existingUser = await prisma.user.findUnique({
      where: { id: id },
    });
    if (!existingUser) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy người dùng" },
        { status: 404 },
      );
    }

    await prisma.user.delete({ where: { id: id } });
    return NextResponse.json({
      success: true,
      message: "Xóa người dùng thành công",
    });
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
