"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

// Dữ liệu các banner thông báo
const bannerItems = [
  {
    text: "🎉 Khai trương cơ sở mới - Giảm ngay 20% tất cả dịch vụ Spa & Grooming!",
    actionText: "Đặt lịch ngay",
    href: "/services",
  },
  {
    text: "🐶 Miễn phí khám sức khỏe định kỳ cho thú cưng vào mỗi thứ Tư hàng tuần.",
    actionText: "Xem chi tiết",
    href: "/news/free-checkup",
  },
  {
    text: "🐱 Combo Cát vệ sinh & Hạt dinh dưỡng Premium giảm tới 30% hôm nay.",
    actionText: "Mua sắm ngay",
    href: "/shop",
  },
];

export function TopAdvertisement() {
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <div className="w-full bg-primary-light/30 text-primary-foreground py-2.5 px-4 overflow-hidden shadow-sm">
      <div className="container mx-auto flex items-center justify-center">
        <Carousel
          setApi={setApi}
          className="w-full container"
          opts={{
            align: "start",
            loop: true,
            dragFree: true,
            watchDrag: false,
          }}>
          <CarouselContent className="ml-0">
            {bannerItems.map((item, index) => (
              <CarouselItem key={index} className="pl-0">
                <div className="flex flex-col sm:flex-row items-center justify-center text-center gap-1.5 sm:gap-3 text-xs sm:text-sm font-medium tracking-wide">
                  {/* Nội dung thông báo */}
                  <span className="flex items-center gap-1.5 font-semibold text-primary">
                    <Sparkles className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                    {item.text}
                  </span>

                  {/* Nút kêu gọi hành động (CTA) */}
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-0.5 font-bold underline underline-offset-4 text-primary hover:text-primary-light transition-colors group">
                    {item.actionText}
                    <ArrowRight className="h-3 w-3 transform transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
}
