import { mockBlogs } from "@/types/blog";
import { mockProducts } from "@/types/product";

import { notFound } from "next/navigation";

// Import các sub-components mới tách
import { TableOfContents } from "./_components/table-of-contents";
import { BlogContent } from "./_components/blog-content";
import { RecommendedProducts } from "./_components/recommended-products";
import { NextBlogReading } from "./_components/next-blog-reading";
import { BackButton } from "@/components/back-button";

interface BlogServiceDetailsProps {
  params: Promise<{ id: string }>;
}

const tableOfContentsData = [
  { id: "phan-1", text: "1. Giới thiệu tổng quan" },
  { id: "phan-2", text: "2. Hướng dẫn chi tiết từng bước" },
  { id: "phan-3", text: "3. Những lưu ý quan trọng từ chuyên gia" },
];

export default async function BlogServiceDetails({
  params,
}: BlogServiceDetailsProps) {
  const { id } = await params;
  const currentIndex = mockBlogs.findIndex((b) => b.id === id);

  if (currentIndex === -1) {
    notFound();
  }
  const blog = mockBlogs[currentIndex];

  const recommendedProductsData = mockProducts.slice(0, 3);

  const nextBlogsData = [];
  for (let i = 1; i <= 3; i++) {
    const nextIndex = (currentIndex + i) % mockBlogs.length;
    nextBlogsData.push(mockBlogs[nextIndex]);
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl pb-20 md:pb-50 lg:pb-60">
      <BackButton />

      <div className="grid grid-cols-1 lg:grid-cols-13 gap-8 items-start">
        <TableOfContents items={tableOfContentsData} />

        <BlogContent blog={blog} />

        <RecommendedProducts products={recommendedProductsData} />
      </div>

      <hr className="border-t border-border/80 mt-16 w-screen relative left-1/2 -translate-x-1/2" />
      <div className="w-full py-6">
        <NextBlogReading blog={nextBlogsData} />
      </div>
    </div>
  );
}
