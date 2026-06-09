import { mockProducts } from "@/types/product";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductInfo } from "./_components/product-info";
import { BackButton } from "@/components/back-button";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = mockProducts.find((item) => item.id === Number(id));
  if (!product) {
    notFound();
  }
  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl pb-20 md:pb-50 lg:pb-60">
      <BackButton />
      {/* Product Info Section */}
      <div className="flex flex-col md:flex-row gap-10 lg:gap-12">
        {/* Left: Image Section */}
        <div className="w-full md:w-5/12 shrink-0">
          <div className="relative w-full aspect-square overflow-hidden rounded-2xl shadow-lg border border-border/50">
            <Image
              src={product.image || "/placeholder-image.png"}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              className="object-cover"
            />
          </div>
        </div>
        {/* Right: Info Section */}
        <ProductInfo product={product} />
      </div>
      <div className="mt-5 md:mt-10 border-t border-border/70 pt-5 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Cột 1: Mô tả sản phẩm */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            Mô tả sản phẩm
          </h2>
          <div className="bg-muted/10 border border-border/60 p-5 rounded-2xl shadow-sm min-h-[250px]">
            <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
              {product.description || "Sản phẩm hiện chưa có mô tả chi tiết."}
            </p>
          </div>
        </div>

        {/* Cột 2: Hướng dẫn sử dụng */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2">
            Hướng dẫn sử dụng
          </h2>
          <div className="border border-border/60 p-5 rounded-2xl shadow-sm min-h-[250px] bg-muted/10">
            <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
              {product.usageInstructions ||
                "Đang cập nhật hướng dẫn sử dụng cho sản phẩm này."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
