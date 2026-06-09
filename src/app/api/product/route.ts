import { NextResponse } from "next/server";

import { productSchema } from "@/lib/validations/product";
import { z } from "zod";
import prisma from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId");
    const status = searchParams.get("status") as any;

    // Xây dựng query tìm kiếm
    const whereClause: any = {};
    if (categoryId) whereClause.categoryId = categoryId;
    if (status) whereClause.status = status;

    const products = await prisma.product.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        variants: true,
      },
    });

    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error("GET Products Error:", error);
    return NextResponse.json(
      { success: false, message: "Lỗi server khi lấy danh sách sản phẩm" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = productSchema.parse(body);

    const { variants, ...productData } = validatedData;

    const newProduct = await prisma.product.create({
      data: {
        ...productData,
        status: productData.status as any,
        variants:
          variants && variants.length > 0
            ? {
                create: variants,
              }
            : undefined,
      },
      include: {
        variants: true,
        category: true,
      },
    });

    return NextResponse.json(
      { success: true, data: newProduct },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST Product Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: (error as z.ZodError<any>).issues },
        { status: 400 },
      );
    }
    if ((error as any).code === "P2002") {
      return NextResponse.json(
        { success: false, message: "Mã sản phẩm (slug/sku) đã tồn tại" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Lỗi server khi tạo sản phẩm" },
      { status: 500 },
    );
  }
}
