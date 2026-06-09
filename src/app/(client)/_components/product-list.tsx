import { Card } from "@/components/ui/card";
import bed from "../../../../public/bed.png";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Giường ngủ thú cưng ấm áp",
    price: "450.000đ",
    image: bed,
  },
  {
    id: 2,
    name: "Đệm tròn cho mèo dâu tây",
    price: "290.000đ",
    image: bed,
  },
  {
    id: 3,
    name: "Nhà gỗ cho chó mèo cao cấp",
    price: "1.250.000đ",
    image: bed,
  },
  {
    id: 4,
    name: "Ổ đệm bông hình thú bông",
    price: "350.000đ",
    image: bed,
  },
];

export const ProductList = () => {
  return (
    <div className=" container w-full flex flex-col space-y-6 px-4 mx-auto pb-10">
      {/* Border */}
      <div className="flex w-full justify-between items-center border border-border/80 bg-card p-4 rounded-2xl shadow-sm shadow-primary/5 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-48 bg-linear-to-r from-primary/5 to-transparent pointer-events-none" />

        <div className="relative pl-4 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-6 before:bg-primary before:rounded-full before:shadow-sm before:shadow-primary/50 z-10">
          <h2 className="text-lg md:text-xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
            Sản phẩm vệ sinh
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
          </h2>
        </div>
        <button className="text-xs md:text-sm font-bold text-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground px-4 py-2 rounded-xl transition-all duration-300 inline-flex items-center gap-1.5 cursor-pointer group shadow-inner z-10">
          Xem tất cả
          <ArrowRight className="h-3.5 w-3.5 transform transition-transform group-hover:translate-x-1 duration-300" />
        </button>
      </div>
      {/* Product item */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 w-full">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col items-center p-3 bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden">
            <Card className="w-full aspect-square flex items-center justify-center overflow-hidden border-none bg-muted/30 rounded-xl relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                loading="eager"
                sizes="(max-w-7xl) 25vw, 50vw"
                className="object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </Card>

            {/* 2. THÔNG TIN CHỮ NẰM DƯỚI */}
            <div className="w-full flex flex-col items-start mt-3 space-y-1">
              <p className="text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                {product.name}
              </p>

              <p className="text-sm md:text-base font-bold text-secondary">
                {product.price}
              </p>
            </div>

            <Button className="w-full mt-4 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold rounded-xl text-xs md:text-sm h-9 md:h-10 transition-colors shadow-sm cursor-pointer">
              Thêm vào giỏ
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
