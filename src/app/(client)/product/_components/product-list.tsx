"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockProducts } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ProductListProps {
  category: string;
  sort: string;
}
export const ProductList = ({ category, sort }: ProductListProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 9;

  useEffect(() => {
    setCurrentPage(1);
  }, [category, sort]);

  let displayProducts =
    category === "Tất cả"
      ? mockProducts
      : mockProducts.filter((p) => p.category === category);

  if (sort === "newest") {
    // Đưa sản phẩm mới (isNew: true) lên đầu
    displayProducts = [...displayProducts].sort(
      (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0),
    );
  } else if (sort === "price-asc") {
    displayProducts = [...displayProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    displayProducts = [...displayProducts].sort((a, b) => b.price - a.price);
  }

  // 3. Tính toán phân trang
  const totalItems = displayProducts.length;
  const totalPages = Math.ceil(displayProducts.length / itemPerPage);

  const startIndex = (currentPage - 1) * itemPerPage;
  const endIndex = startIndex + itemPerPage;
  const paginatedProducts = displayProducts.slice(startIndex, endIndex);

  if (paginatedProducts.length === 0) {
    return (
      <div className="text-center py-20 text-muted-foreground font-medium">
        Không tìm thấy sản phẩm nào trong danh mục này.
      </div>
    );
  }

  return (
    <div className="w-full space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 w-full pt-3">
        {paginatedProducts.map((product) => (
          <div
            key={product.id}
            className="flex flex-col items-center p-3 bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group relative">
            <Link
              href={`/product/${product.id}`}
              className="w-full cursor-pointer">
              <Card className="w-full aspect-square flex items-center justify-center overflow-hidden border-none bg-muted/30 rounded-xl relative">
                <div className="absolute inset-0 bg-primary/5 flex items-center justify-center text-xs font-semibold text-primary">
                  <Image
                    src={product.image || ""}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="eager"
                  />
                </div>
                {product.isNew && (
                  <span className="absolute top-2 left-2 bg-secondary text-secondary-foreground text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                    New
                  </span>
                )}
              </Card>
            </Link>

            <div className="w-full flex flex-col items-start mt-3 space-y-1">
              <p className="text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                {product.name}
              </p>
              <p className="text-sm md:text-base font-bold text-secondary">
                {product.price.toLocaleString("vi-VN")}đ
              </p>
            </div>

            <Button className="w-full mt-4 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold rounded-xl text-xs md:text-sm h-9 md:h-10 cursor-pointer">
              Thêm vào giỏ
            </Button>
          </div>
        ))}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 pt-4">
          {/* Nút Trước */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="rounded-lg text-xs">
            Trước
          </Button>

          {/* Danh sách số trang */}
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNum = index + 1;
            return (
              <Button
                key={pageNum}
                variant={currentPage === pageNum ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(pageNum)}
                className={`w-9 h-9 rounded-lg text-xs ${
                  currentPage === pageNum ? "font-bold" : ""
                }`}>
                {pageNum}
              </Button>
            );
          })}

          {/* Nút Sau */}
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="rounded-lg text-xs">
            Sau
          </Button>
        </div>
      )}
    </div>
  );
};
