import { NextResponse } from "next/server";

import { productSchema } from "@/lib/validations/product";
import { z } from "zod";
import prisma from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id }, // Thử tìm bằng ID trước
      include: {
        category: true,
        variants: true,
      },
    });

    if (!product) {
      // Nếu không tìm thấy bằng ID, thử tìm bằng slug
      const productBySlug = await prisma.product.findUnique({
        where: { slug: id },
        include: {
          category: true,
          variants: true,
        },
      });

      if (!productBySlug) {
        return NextResponse.json(
          { success: false, message: "Không tìm thấy sản phẩm" },
          { status: 404 },
        );
      }
      return NextResponse.json({ success: true, data: productBySlug });
    }

    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    console.error("GET Product by ID Error:", error);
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
    const validatedData = productSchema.parse(body);

    const { variants, ...productData } = validatedData;

    // Cập nhật sản phẩm, biến thể sẽ được xử lý riêng nếu cần nâng cao
    // Ở đây dùng Prisma transaction hoặc cập nhật cơ bản
    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        ...productData,
        status: productData.status as any,
      },
      include: {
        category: true,
        variants: true,
      },
    });

    return NextResponse.json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("PUT Product Error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: (error as z.ZodError<any>).issues },
        { status: 400 },
      );
    }
    if ((error as any).code === "P2025") {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy sản phẩm để cập nhật" },
        { status: 404 },
      );
    }
    if ((error as any).code === "P2002") {
      return NextResponse.json(
        { success: false, message: "Mã sản phẩm (slug/sku) đã tồn tại" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Lỗi server khi cập nhật sản phẩm" },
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
    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Xóa sản phẩm thành công",
    });
  } catch (error) {
    console.error("DELETE Product Error:", error);
    if ((error as any).code === "P2025") {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy sản phẩm để xóa" },
        { status: 404 },
      );
    }
    return NextResponse.json(
      { success: false, message: "Lỗi server khi xóa sản phẩm" },
      { status: 500 },
    );
  }
}
