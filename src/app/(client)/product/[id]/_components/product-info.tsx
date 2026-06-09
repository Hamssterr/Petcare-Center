"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Truck, ShieldCheckIcon } from "lucide-react";
import { IProduct } from "@/types/product";

export function ProductInfo({ product }: { product: IProduct }) {
  const defaultVariant = product.variants?.[0] || {
    price: product.price,
    stock: 10,
    size: "N/A" as any,
  };
  const [selectedVariant, setSelectedVariant] = useState(defaultVariant);
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (type: "inc" | "dec") => {
    if (type === "inc") {
      if (quantity < selectedVariant.stock) {
        setQuantity((prev) => prev + 1);
      }
    } else {
      if (quantity > 1) {
        setQuantity((prev) => prev - 1);
      }
    }
  };
  const handleVariantChange = (
    variant: NonNullable<typeof product.variants>[0],
  ) => {
    setSelectedVariant(variant);
    setQuantity(1);
  };

  return (
    <div className="w-full md:w-7/12 flex flex-col justify-between pt-2">
      <div className="space-y-8">
        {/* 1. Tên & Giá sản phẩm (Giá chạy động) */}
        <div className="space-y-3">
          <h1 className="text-2xl md:text-4xl font-extrabold text-foreground tracking-tight">
            {product.name}
          </h1>
          <div className="flex items-center gap-4">
            <p className="text-2xl md:text-3xl font-black text-secondary">
              {selectedVariant.price.toLocaleString("vi-VN")}đ
            </p>
            <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full">
              {product.category}
            </span>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                selectedVariant.stock > 0
                  ? "bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full"
                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              }`}>
              {selectedVariant.stock > 0
                ? `Còn ${selectedVariant.stock} sản phẩm`
                : "Hết hàng"}
            </span>
          </div>
        </div>

        {/* 2. Khối chọn Biến thể (Size) chạy vòng lặp động từ dữ liệu thực tế */}
        <div className="border-t border-b border-border/60 py-6 space-y-5">
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-foreground">
                Chọn kích thước:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants?.map((variant) => {
                const isSelected = selectedVariant.size === variant.size;
                return (
                  <button
                    key={variant.size}
                    disabled={variant.stock === 0}
                    onClick={() => handleVariantChange(variant)}
                    className={`px-4 h-10 text-xs font-semibold rounded-lg border transition-all ${
                      isSelected
                        ? "border-primary bg-primary/5 text-primary shadow-sm font-bold"
                        : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                    } ${variant.stock === 0 ? "opacity-40 cursor-not-allowed line-through" : ""}`}>
                    {variant.size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thông số nhanh tự động ẩn nếu sản phẩm không có mô tả đặc tính */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground pt-1">
            <div>
              • <strong>Thương hiệu:</strong> {product.brand}
            </div>
            <div>
              • <strong>Thích hợp:</strong> {product.petType}
            </div>
          </div>
        </div>

        {/* 3. Chính sách dịch vụ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
          <div className="flex gap-3 items-center">
            <Truck className="h-6 w-6 text-primary shrink-0" />
            <div className="flex flex-col">
              <span className="text-base font-semibold">
                Giao hàng miễn phí
              </span>
              <span className="text-sm text-muted-foreground">
                Cho các đơn hàng dưới bán kính 2KM
              </span>
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <ShieldCheckIcon className="h-6 w-6 text-primary shrink-0" />
            <div className="flex flex-col">
              <span className="text-base font-semibold">
                Cam kết chính hãng
              </span>
              <span className="text-sm text-muted-foreground">
                Hoàn tiền 100% nếu phát hiện hàng giả
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Cụm nút Số lượng & Mua hàng hoàn thiện  */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 mt-12 md:mt-auto md:self-end w-full md:w-auto">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center border border-border rounded-lg overflow-hidden h-12 bg-background shadow-sm shrink-0 flex-1 md:flex-initial justify-between md:justify-start">
            <button
              onClick={() => handleQuantityChange("dec")}
              disabled={selectedVariant.stock === 0}
              className="flex items-center justify-center p-3 hover:bg-muted transition-colors text-lg font-medium w-12 h-full text-muted-foreground hover:text-foreground disabled:opacity-50">
              -
            </button>
            <span className="flex items-center justify-center px-5 text-xl font-semibold border-x border-border h-full min-w-[60px] text-foreground flex-1 md:flex-none">
              {selectedVariant.stock === 0 ? 0 : quantity}
            </span>
            <button
              onClick={() => handleQuantityChange("inc")}
              disabled={
                selectedVariant.stock === 0 || quantity >= selectedVariant.stock
              }
              className="flex items-center justify-center p-3 hover:bg-muted transition-colors text-lg font-medium w-12 h-full text-muted-foreground hover:text-foreground disabled:opacity-50">
              +
            </button>
          </div>

          <Button
            disabled={selectedVariant.stock === 0}
            variant="outline"
            className="md:hidden h-12 text-sm font-bold px-4 rounded-xl border-secondary text-secondary hover:bg-secondary/5 flex-1 transition-all">
            Thêm vào giỏ
          </Button>
        </div>

        <div className="flex flex-row gap-3 w-full md:w-auto">
          <Button
            disabled={selectedVariant.stock === 0}
            variant="outline"
            className="hidden md:flex h-12 text-base font-bold px-6 rounded-xl border-secondary text-secondary hover:bg-secondary/5 transition-all">
            Thêm vào giỏ
          </Button>
          <Button
            disabled={selectedVariant.stock === 0}
            className="h-12 text-sm md:text-base font-bold px-8 rounded-xl shadow-md hover:shadow-lg transition-all bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full md:w-auto flex-1 md:flex-initial">
            {selectedVariant.stock > 0 ? "Mua ngay" : "Hết hàng"}
          </Button>
        </div>
      </div>
    </div>
  );
}
