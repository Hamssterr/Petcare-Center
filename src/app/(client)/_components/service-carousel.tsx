"use client";

import Image from "next/image";
import Logo from "../../../../public/dog.png";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";
import { useEffect, useState } from "react";

import { mockServices } from "@/types/service";

export const ServiceCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [api]);
  return (
    <div className="w-full bg-background py-5 px-4">
      <div className="container mx-auto space-y-2">
        {/* --- HEADER --- */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="relative">
            <Image
              src={Logo}
              alt="Icon trang trí dịch vụ nổi bật"
              width={300}
              priority
              className="object-contain"
            />
          </div>
          <div className="space-y-1">
            <h2 className="text-primary font-black text-3xl tracking-tight">
              Dịch vụ nổi bật
            </h2>
            <p className="text-sm text-muted-foreground max-w-md">
              Chúng tôi tự hào cung cấp đầy đủ nhất các dịch vụ chăm sóc thú
              cưng của bạn!
            </p>
          </div>
        </div>

        {/* --- CAROUSEL --- */}
        <div className="w-full pb-8">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full overflow-visible relative group">
            <CarouselContent className="-ml-4 overflow-visible py-6">
              {mockServices.map((item, index) => {
                return (
                  <CarouselItem
                    key={index}
                    className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 pb-12 pt-8">
                    <Link
                      href={`/service/${item.id}`}
                      className="flex flex-col items-center justify-center group outline-none h-full">
                      {/* Floating Image Area (No solid background) */}
                      <div className="relative w-40 h-40 md:w-52 md:h-52 mb-6 flex items-center justify-center">
                        {/* Soft Ambient Glow (appears on hover) */}
                        <div className="absolute inset-10 bg-primary/30 rounded-full blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        {/* 3D Image */}
                        <div className="relative w-full h-full transform group-hover:scale-110 group-hover:-translate-y-4 transition-all duration-500 ease-out z-10">
                          {item.image && (
                            <Image
                              src={item.image}
                              alt={item.name}
                              className="object-contain drop-shadow-xl group-hover:drop-shadow-2xl transition-all duration-500"
                              fill
                              sizes="(max-width: 768px) 160px, 208px"
                            />
                          )}
                        </div>
                      </div>

                      {/* Text Content */}
                      <div className="flex flex-col items-center text-center relative">
                        <h3 className="font-bold text-lg md:text-xl text-foreground group-hover:text-primary transition-colors leading-tight">
                          {item.name}
                        </h3>
                        {/* Animated Underline */}
                        <div className="mt-3 w-0 h-[3px] bg-primary rounded-full group-hover:w-8 transition-all duration-300" />
                      </div>
                    </Link>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            {/* Navigation Buttons (visible on hover or larger screens) */}
            <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <CarouselPrevious className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 z-20 shadow-md bg-background/80 backdrop-blur-sm border-white/50 hover:bg-background hover:text-primary" />
              <CarouselNext className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 z-20 shadow-md bg-background/80 backdrop-blur-sm border-white/50 hover:bg-background hover:text-primary" />
            </div>
          </Carousel>
        </div>
      </div>
    </div>
  );
};
