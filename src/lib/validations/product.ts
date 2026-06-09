import * as z from "zod";

export const categorySchema = z.object({
  name: z.string().min(1, "Tên danh mục là bắt buộc"),
  slug: z.string().min(1, "Slug là bắt buộc"),
  description: z.string().optional().nullable(),
});

export const productVariantSchema = z.object({
  sku: z.string().min(1, "SKU là bắt buộc"),
  name: z.string().min(1, "Tên biến thể là bắt buộc"),
  price: z.number().min(0, "Giá không được nhỏ hơn 0"),
  compareAtPrice: z.number().optional().nullable(),
  stock: z.number().int().min(0, "Tồn kho không được nhỏ hơn 0"),
});

export const productSchema = z.object({
  name: z.string().min(1, "Tên sản phẩm là bắt buộc"),
  slug: z.string().min(1, "Slug là bắt buộc"),
  sku: z.string().optional().nullable(),
  brand: z.string().optional().nullable(),
  petType: z.string().optional().nullable(),
  basePrice: z.number().min(0, "Giá cơ bản không được nhỏ hơn 0"),
  images: z.array(z.string()).default([]),
  shortDescription: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  usageInstructions: z.string().optional().nullable(),
  status: z
    .enum(["DRAFT", "ACTIVE", "OUT_OF_STOCK", "ARCHIVED"])
    .default("DRAFT"),
  badges: z.array(z.string()).default([]),
  isOnSale: z.boolean().default(false),
  discountPrice: z.number().optional().nullable(),
  discountPercentage: z.number().optional().nullable(),
  categoryId: z.string().min(1, "Danh mục là bắt buộc"),
  variants: z.array(productVariantSchema).optional(),
});
