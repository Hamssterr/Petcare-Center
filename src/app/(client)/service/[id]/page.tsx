import { mockServicesData } from "@/types/service";
import { BackButton } from "@/components/back-button";
import Image from "next/image";
import { Clock, Info, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";

interface ServiceDetailsPageProps {
  params: Promise<{ id: string }>;
}
export default async function ServiceDetails({
  params,
}: ServiceDetailsPageProps) {
  const { id } = await params;
  const serviceData = mockServicesData.find((service) => service.id === id);

  if (!serviceData) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl pb-20 md:pb-32">
      <BackButton />

      {/* Hero Header */}
      <div className="flex flex-col gap-6 md:gap-10">
        {serviceData.image && (
          <div className="relative w-full aspect-video md:aspect-21/9 rounded-3xl overflow-hidden shadow-lg border border-border/40 group">
            <Image
              src={serviceData.image}
              alt={serviceData.name}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white pr-6">
              <h1 className="text-3xl md:text-5xl font-black mb-3 md:mb-5 tracking-tight drop-shadow-md">
                {serviceData.name}
              </h1>
              <div className="flex items-center gap-3 text-sm md:text-base font-semibold drop-shadow">
                <span className="flex items-center gap-1.5 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md">
                  <Info className="w-4 h-4" />
                  {serviceData.petType}
                </span>
                <span className="flex items-center gap-1.5 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md">
                  <Clock className="w-4 h-4" />
                  {serviceData.duration}
                </span>
              </div>
            </div>
          </div>
        )}

        {!serviceData.image && (
          <div>
            <h1 className="text-3xl md:text-5xl font-black text-foreground mb-4">
              {serviceData.name}
            </h1>
            <div className="flex items-center gap-4 text-sm md:text-base font-semibold text-muted-foreground">
              <span className="flex items-center gap-1.5 bg-muted px-4 py-1.5 rounded-full">
                <Info className="w-4 h-4" />
                {serviceData.petType}
              </span>
              <span className="flex items-center gap-1.5 bg-muted px-4 py-1.5 rounded-full">
                <Clock className="w-4 h-4" />
                {serviceData.duration}
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 items-start mt-4">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            <div className="prose prose-neutral max-w-none">
              <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                Tổng quan dịch vụ
              </h3>
              <p className="text-lg text-foreground/90 font-medium leading-relaxed mb-8">
                {serviceData.description}
              </p>

              <div className="w-16 h-1 bg-primary/30 rounded-full mb-8"></div>

              <div className="text-foreground/80 leading-loose whitespace-pre-line text-base md:text-lg">
                {serviceData.content || "Nội dung đang được cập nhật..."}
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="md:col-span-1 sticky top-24 bg-card border border-border/50 rounded-2xl p-6 shadow-xl shadow-primary/5">
            <h3 className="font-bold text-lg mb-2 text-foreground">
              Bạn cần tư vấn thêm?
            </h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Hãy để chuyên gia của chúng tôi hỗ trợ. Đặt lịch khám hoặc sử dụng
              dịch vụ ngay hôm nay.
            </p>
            <div className="space-y-4">
              <Link href="/contact" className="w-full block">
                <Button className="w-full h-12 text-base font-bold group rounded-xl shadow-md">
                  Đặt lịch ngay
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-muted-foreground pt-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                Hỗ trợ tư vấn miễn phí 24/7
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
