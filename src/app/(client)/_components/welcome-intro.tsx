import { Button } from "@/components/ui/button";
import Image from "next/image";

export const WelcomeIntro = () => {
  return (
    <div className="container px-4 mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center justify-center">
        {/* Left */}
        <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
          <h1 className="text-2xl sm:text-3xl text-primary font-bold">
            Về chúng tôi
          </h1>
          <div className=" flex flex-col space-y-3 max-w-xl">
            <p className="text-muted-foreground/80 text-sm md:text-base font-medium leading-relaxed text-justify sm:text-left">
              Công ty trách nhiệm hữu hạn Thú - y Red là hệ thống phòng khám thú
              - y cung cấp đầy đủ các dịch vụ khám chữa bệnh, chăm sóc và phụ
              kiện, thức ăn cho thú nhỏ. Thú - y Red ( Red vet ) có đầy đủ chứng
              chỉ và giấy phép hoạt động kinh doanh. Năm 2016, thú - y Red được
              thành lập và qua hơn 4 năm phát triển, Red vet đã vươn mình và trở
              thành một trong những thương hiệu thú y uy tín và chất lượng hàng
              đầu.
            </p>
            <p className="text-muted-foreground/80 text-sm md:text-base font-medium leading-relaxed text-justify sm:text-left">
              Trong bối cảnh phát triển ngày càng lớn mạnh của ngành thú y trong
              và ngoài nước, đặc biệt, việc nuôi thú cưng dần được ưa chuộng và
              thịnh hành.a
            </p>
          </div>
          <Button className="h-10 px-6 font-semibold rounded-xl cursor-pointer">
            Xem thêm
          </Button>
        </div>
        {/* Right */}
        <div className="lg:col-span-5 w-full flex justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-md lg:max-w-none aspect-4/3 sm:aspect-16/10 lg:aspect-[1.1] rounded-[24px] md:rounded-brand overflow-hidden shadow-md border border-border/40 bg-muted/20">
            <Image
              src="https://images.unsplash.com/photo-1581888227599-779811939961?q=80&w=800&auto=format&fit=crop"
              alt="Hệ thống phòng khám thú y Red Vet uy tín chất lượng"
              fill
              sizes="(max-w-7xl) 100vw, 50vw"
              priority={true}
              className="object-cover transform hover:scale-103 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
