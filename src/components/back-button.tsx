"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export const BackButton = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-primary mb-10 transition-colors group cursor-pointer">
      <ChevronLeft className="h-4 w-4 transform transition-transform group-hover:-translate-x-0.5" />
      Quay lại
    </button>
  );
};
