import Image from "next/image";
import { CalendarDays, Clock } from "lucide-react";
import { Blog } from "@/types/blog";

interface BlogContentProps {
  blog: Blog;
}

export const BlogContent = ({ blog }: BlogContentProps) => {
  return (
    <div className="col-span-1 lg:col-span-7 space-y-6">
      <h1 className="font-extrabold text-2xl md:text-3xl text-foreground tracking-tight leading-tight">
        {blog.title}
      </h1>

      {/* Meta data */}
      <div className="flex flex-wrap gap-4 text-xs font-medium text-muted-foreground/80 py-3 border-border/60">
        <div className="flex items-center gap-1.5">
          <CalendarDays className="h-4 w-4 text-primary/70" />
          <span>Đăng ngày: {blog.createdAt}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-primary/70" />
          <span>Chuyên mục: {blog.category || "Kiến thức"}</span>
        </div>
      </div>

      {/* Ảnh bài viết */}
      <div className="relative w-full aspect-video overflow-hidden rounded-xl border">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
          className="object-cover"
        />
      </div>

      {/* Nội dung chữ bài viết */}
      <div className="prose prose-neutral max-w-none">
        <p className="text-foreground/90 text-sm md:text-base leading-relaxed whitespace-pre-line tracking-normal">
          {blog.content || blog.description}
        </p>
      </div>
    </div>
  );
};
