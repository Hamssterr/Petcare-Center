"use client";
import { Button } from "@/components/ui/button";
import { CATEGORY_LIST } from "@/types/product";
import { useSearchParams, useRouter } from "next/navigation";

export const Category = ({ activeCategory }: { activeCategory: string }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const handleSelectCategory = (categoryName: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (categoryName === "Tất cả") {
      params.delete("category");
    } else {
      params.set("category", categoryName);
    }
    router.push(`/product?${params.toString()}`);
  };
  return (
    <div className="w-full flex flex-col space-y-4 border border-border/60 bg-card p-3 rounded-2xl">
      <div className="text-left space-y-3">
        <p className="text-lg font-bold uppercase tracking-widest text-primary">
          Bộ lọc
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <h2 className="text-base font-semibold text-muted-foreground tracking-tight">
          Danh mục
        </h2>
        {CATEGORY_LIST.map((cat, index) => {
          const isActive = activeCategory === cat;
          return (
            <div key={index}>
              <Button
                onClick={() => handleSelectCategory(cat)}
                variant={"ghost"}
                className={`w-full justify-start rounded-xl text-sm font-semibold transition-all duration-200 px-4 py-5 ${
                  isActive
                    ? "shadow-primary/20 bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}>
                {cat}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
