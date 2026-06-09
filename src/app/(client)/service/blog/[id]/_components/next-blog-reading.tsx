import Image from "next/image";
import Link from "next/link";
import { Blog } from "@/types/blog";
import { ArrowRight } from "lucide-react";

interface NextBlogReadingProps {
  blog: Blog[];
}

export const NextBlogReading = ({ blog }: NextBlogReadingProps) => {
  return (
    <div className="space-y-6 w-full">
      {/* Tiêu đề mục gợi ý */}
      <div className="flex flex-col space-y-1">
        <h3 className="font-extrabold text-xl md:text-2xl text-foreground tracking-tight">
          Bài viết liên quan bạn nên đọc
        </h3>
        <p className="text-xs md:text-sm text-muted-foreground">
          Bổ sung thêm kiến thức bổ ích để chăm sóc tốt nhất cho Boss yêu
        </p>
      </div>

      {/* Danh sách 3 bài viết */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blog.map((item) => (
          <Link
            key={item.id}
            href={`/service/blog/${item.id}`}
            className="flex flex-col bg-card border border-border/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer">
            {/* Ảnh bài viết tỉ lệ 16:9 */}
            <div className="relative w-full aspect-video overflow-hidden bg-muted/20">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {item.category}
              </span>
            </div>

            {/* Khối chữ bên dưới ảnh */}
            <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
              <div className="space-y-1">
                <h4 className="font-bold text-sm md:text-base text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Nút giả xem chi tiết */}
              <div className="flex items-center gap-1 text-xs font-bold text-primary group-hover:underline pt-2 border-t border-border/40">
                <span>Đọc bài viết</span>
                <ArrowRight className="h-3 w-3 transform transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
