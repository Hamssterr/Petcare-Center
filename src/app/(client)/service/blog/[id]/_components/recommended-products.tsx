import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { IProduct } from "@/types/product";

interface RecommendedProductsProps {
  products: IProduct[];
}

export const RecommendedProducts = ({ products }: RecommendedProductsProps) => {
  return (
    <div className="col-span-1 lg:col-span-3 sticky top-24 space-y-4">
      <div className="flex items-center gap-2 font-bold text-sm text-foreground px-1">
        <ShoppingBag className="h-4 w-4 text-primary" />
        <span>Sản phẩm khuyên dùng</span>
      </div>

      <div className="flex flex-col gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="flex items-center gap-3 bg-card border border-border/60 p-3 rounded-xl shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300 group cursor-pointer">
            {/* Ảnh sản phẩm nhỏ */}
            <div className="relative w-16 h-16 rounded-lg overflow-hidden border shrink-0 bg-muted/20">
              <Image
                src={product.image || "/placeholder-image.png"}
                alt={product.name}
                fill
                sizes="64px"
                className="object-cover group-hover:scale-105 transition-transform"
              />
            </div>

            {/* Thông tin tên và giá */}
            <div className="flex flex-col justify-center min-w-0 flex-1">
              <h4 className="text-xs font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                {product.name}
              </h4>
              <p className="text-xs font-extrabold text-secondary mt-1">
                {product.variants
                  ? product.variants[0].price.toLocaleString("vi-VN")
                  : product.price?.toLocaleString("vi-VN")}
                đ
              </p>
            </div>
          </Link>
        ))}

        <Link href="/product" className="block w-full">
          <button className="w-full h-10 border border-dashed border-primary/50 text-primary text-xs font-bold rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors">
            Xem thêm sản phẩm cửa hàng →
          </button>
        </Link>
      </div>
    </div>
  );
};
