"use client";
import { Button } from "@/components/ui/button";
import { BlogFilter } from "@/types/blog";
import { useRouter, useSearchParams } from "next/navigation";

import { useState } from "react";

export const BlogFilterBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "all";

  const handleSelectedCategory = (value: string) => {
    if (value === currentCategory || value === "all") {
      router.push("/service/blog");
    } else {
      router.push(`/service/blog?category=${value}`);
    }
  };
  return (
    <div className="flex gap-2 ">
      {BlogFilter.map((filter) => {
        const isActive = currentCategory === filter.code;
        return (
          <Button
            key={filter.code}
            onClick={() => handleSelectedCategory(filter.code)}
            variant={isActive ? "default" : "outline"}
            className={`rounded-xl px-4 py-2 text-xs font-bold cursor-pointer transition-all duration-200
              ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/10 border-primary"
                  : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}>
            {filter.name}
          </Button>
        );
      })}
    </div>
  );
};
