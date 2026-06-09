import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { BlogFilterBar } from "./_components/blog-filter-bar";
import { mockBlogs } from "@/types/blog";

import Image from "next/image";
import { Button } from "@/components/ui/button";

interface BlogPageProps {
  searchParams: Promise<{ category?: string; page?: string }>;
}
export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const activeCategory = params.category || "all";
  const currentPage = parseInt(params.page || "1", 10);

  const filteredBlogs =
    activeCategory === "all"
      ? mockBlogs
      : mockBlogs.filter((b) => b.category === activeCategory);

  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBlogs = filteredBlogs.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl pb-20 md:pb-50 lg:pb-60">
      {/* Tiêu đề */}
      <div className="space-y-2 mb-8 text-left">
        <h1 className="text-2xl lg:text-3xl font-black text-primary tracking-tight">
          Tin tức và kiến thức bổ ích
        </h1>
        <p className="text-sm text-muted-foreground max-w-md">
          Cẩm nang chăm sóc khoa học giúp thú cưng luôn khỏe mạnh và hạnh phúc
          trọn vẹn.
        </p>
      </div>

      {/* THANH BỘ LỌC */}
      <div className="pb-6 mb-8">
        <BlogFilterBar />
      </div>

      {/* Danh sách bài viết */}

      {filteredBlogs.length > 0 ? (
        <div className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {paginatedBlogs.map((blog) => (
              <Link
                key={blog.id}
                href={`/service/blog/${blog.id}`}
                className="space-y-2 cursor-pointer group ">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  priority
                  width={200}
                  height={200}
                  className="rounded-lg w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
                />
                <div className="flex flex-col gap-2">
                  <span className="font-semibold text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors duration-300 ease-in-out">
                    {blog.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {blog.createdAt}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              {currentPage > 1 ? (
                <Link
                  href={`/service/blog?category=${activeCategory}&page=${
                    currentPage - 1
                  }`}>
                  <Button variant="outline" size="sm">
                    Trước
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" size="sm" disabled>
                  Trước
                </Button>
              )}

              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <Link
                    key={i}
                    href={`/service/blog?category=${activeCategory}&page=${
                      i + 1
                    }`}>
                    <Button
                      variant={currentPage === i + 1 ? "default" : "outline"}
                      size="sm"
                      className="w-9 h-9 p-0 rounded-lg">
                      {i + 1}
                    </Button>
                  </Link>
                ))}
              </div>

              {currentPage < totalPages ? (
                <Link
                  href={`/service/blog?category=${activeCategory}&page=${
                    currentPage + 1
                  }`}>
                  <Button variant="outline" size="sm">
                    Sau
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" size="sm" disabled>
                  Sau
                </Button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center text-muted-foreground p-6 py-15">
          Không tìm thấy bài viết nào
        </div>
      )}
    </div>
  );
}
