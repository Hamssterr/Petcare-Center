"use client";

import { mockBlogs } from "@/types/blog";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const BlogService = () => {
  return (
    <div className="flex flex-col space-y-6 md:space-y-8 w-full py-6 md:py-8 mx-auto px-4">
      {/* Khối tiêu đề tinh chỉnh lại cỡ chữ cho mobile đỡ bị thô */}
      <div className="w-full space-y-1">
        <h3 className="font-bold text-primary text-xl md:text-2xl tracking-tight">
          Kiến thức
        </h3>
        <h1 className="text-muted-foreground/80 text-sm md:text-base font-medium">
          Những kiến thức liên quan đến thú cưng của bạn
        </h1>
      </div>

      <div className="flex flex-col gap-4 md:gap-6 max-w-4xl w-full">
        {[...mockBlogs]
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          )
          .slice(0, 3)
          .map((blog, index) => {
            const isFirst = index === 0;
            return (
              <Link
                key={blog.id}
                href={`/service/blog/${blog.id}`}
                className={`flex bg-card border border-border/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer ${
                  isFirst
                    ? "flex-col w-full"
                    : "flex-row items-center p-2.5 md:p-3 gap-3 md:gap-6 w-full"
                }`}>
                <div
                  className={`relative overflow-hidden shrink-0 ${
                    isFirst
                      ? "aspect-video w-full"
                      : "w-24 h-20 sm:w-40 sm:h-28 rounded-xl"
                  }`}>
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    priority={index < 3} // Bật priority cho tối đa 3 bài đầu tiên vì trên màn hình lớn có thể chúng đều hiển thị above-the-fold
                    sizes={
                      isFirst
                        ? "(max-width: 768px) 100vw, 768px"
                        : "(max-width: 768px) 96px, 160px"
                    }
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div
                  className={`flex flex-col justify-between flex-1 ${
                    isFirst ? "p-4 md:p-5" : "p-1 md:p-2 pr-2 md:pr-4"
                  }`}>
                  <div className="space-y-1 md:space-y-2">
                    <h4
                      className={`font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug ${
                        isFirst
                          ? "text-lg md:text-xl font-black"
                          : "text-xs md:text-base font-bold"
                      }`}>
                      {blog.title}
                    </h4>
                    <p
                      className={`text-muted-foreground leading-relaxed ${
                        isFirst
                          ? "text-sm line-clamp-3"
                          : "text-[11px] md:text-sm line-clamp-2 md:line-clamp-3" // Thu nhỏ chữ description bài nhỏ trên mobile và giới hạn 2 dòng
                      }`}>
                      {blog.description}
                    </p>
                  </div>

                  <span className="text-[10px] md:text-xs text-muted-foreground/60 mt-2 md:mt-4 font-medium">
                    {blog.createdAt}
                  </span>
                </div>
              </Link>
            );
          })}
        <Link href={"/service/blog"}>
          <p className="text-end text-sm text-primary hover:underline cursor-pointer flex items-center justify-end">
            Xem tất cả <ArrowRight className="w-4 h-4" />
          </p>
        </Link>
      </div>
    </div>
  );
};
