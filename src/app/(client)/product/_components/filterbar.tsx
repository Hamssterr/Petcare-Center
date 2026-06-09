"use client";
import { Button } from "@/components/ui/button";
import { SORT_OPTIONS, SortOptionCode } from "@/types/product";
import { useRouter, useSearchParams } from "next/navigation";

export const FilterBar = ({ activeSort }: { activeSort: string }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const handleChangeSort = (sortOptionCode: SortOptionCode) => {
    const params = new URLSearchParams(searchParams.toString());
    if (sortOptionCode === "default") {
      params.delete("sort");
    } else {
      params.set("sort", sortOptionCode);
    }
    router.push(`/product?${params.toString()}`);
  };
  return (
    <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between border border-border/60 bg-card p-4 rounded-2xl gap-4 shadow-sm shadow-primary/5">
      <p className="text-sm font-semibold text-muted-foreground">
        Sắp xếp theo tiêu chí:
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {SORT_OPTIONS.map((sortOption) => (
          <Button
            key={sortOption.code}
            variant={"ghost"}
            onClick={() => handleChangeSort(sortOption.code)}
            className={`text-xs font-bold px-3 py-2 rounded-lg transition-all cursor-pointer
              ${
                activeSort === sortOption.code
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}>
            {sortOption.label}
          </Button>
        ))}
      </div>
    </div>
  );
};
