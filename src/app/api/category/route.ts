import { NextResponse } from "next/server";
import { categorySchema } from "@/lib/validations/product";
import { z } from "zod";
import prisma from "@/lib/db";

export async function GET(request: Request) {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { products: true },
        },
      },
    });
    return NextResponse.json({ success: true, data: categories });
  } catch (error) {
    console.error("GET Categories Error:", error);
    return NextResponse.json(
      { success: false, message: "Lỗi server khi lấy danh sách danh mục" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = categorySchema.parse(body);

    const newCategory = await prisma.category.create({
      data: validatedData,
    });

    return NextResponse.json(
      { success: true, data: newCategory },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST Category Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: (error as z.ZodError<any>).issues },
        { status: 400 },
      );
    }
    // Prisma unique constraint error
    if ((error as any).code === "P2002") {
      return NextResponse.json(
        { success: false, message: "Tên danh mục hoặc slug đã tồn tại" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Lỗi server khi tạo danh mục" },
      { status: 500 },
    );
  }
}
