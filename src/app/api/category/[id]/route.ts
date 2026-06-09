import { NextResponse } from "next/server";

import { categorySchema } from "@/lib/validations/product";
import { z } from "zod";
import prisma from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        products: true,
      },
    });

    if (!category) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy danh mục" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: category });
  } catch (error) {
    console.error("GET Category by ID Error:", error);
    return NextResponse.json(
      { success: false, message: "Lỗi server" },
      { status: 500 },
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const validatedData = categorySchema.parse(body);

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: validatedData,
    });

    return NextResponse.json({ success: true, data: updatedCategory });
  } catch (error) {
    console.error("PUT Category Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: (error as z.ZodError<any>).issues },
        { status: 400 },
      );
    }
    if ((error as any).code === "P2025") {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy danh mục để cập nhật" },
        { status: 404 },
      );
    }
    if ((error as any).code === "P2002") {
      return NextResponse.json(
        { success: false, message: "Tên danh mục hoặc slug đã tồn tại" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Lỗi server khi cập nhật danh mục" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await prisma.category.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Xóa danh mục thành công",
    });
  } catch (error) {
    console.error("DELETE Category Error:", error);
    if ((error as any).code === "P2025") {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy danh mục để xóa" },
        { status: 404 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Lỗi server khi xóa danh mục" },
      { status: 500 },
    );
  }
}
