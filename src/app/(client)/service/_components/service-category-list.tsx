import Image from "next/image";
import Logo from "../../../../../public/dog.png";
import image from "../../../../../public/food.png";
import { mockServices } from "@/types/service";
import Link from "next/link";

export const ServiceCategoryList = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col justify-center items-center text-center">
        <Image
          src={Logo}
          alt="Icon trang trí dịch vụ nổi bật"
          width={200}
          priority
          loading="eager"
          className="object-contain "
        />
        <h3 className="font-bold text-primary text-2xl">Dịch vụ & Lĩnh vực</h3>
      </div>
      <div className="grid grid-cols-2 pt-3 md:grid-cols-3 gap-6 md:gap-8 px-4 mx-auto w-full max-w-5xl">
        {mockServices.map((service) => {
          return (
            <Link
              key={service.id}
              href={`/service/${service.id}`}
              className="flex flex-col items-center p-4 cursor-pointer text-center group">
              {/* Khung tròn chứa hình ảnh/icon của dịch vụ */}
              <div className="relative w-24 h-24 md:w-36 md:h-36 mb-3 bg-primary/5 rounded-full overflow-hidden flex items-center justify-center group-hover:scale-105 group-hover:bg-primary/10 transition-all duration-300 shadow-sm border border-border/40">
                <Image
                  src={service.image || image}
                  alt={service.name}
                  fill
                  sizes="(max-width: 768px) 96px, 144px"
                  className="object-cover"
                />
              </div>

              {/* Tên dịch vụ ngắn gọn */}
              <h4 className="font-bold text-sm md:text-base text-primary/80 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                {service.name}
              </h4>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
