
import { Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-background px-4 overflow-hidden shadow-md shadow-muted/50 dark:shadow-none">
      <div className="relative container mx-auto bg-card rounded-[32px] md:rounded-brand p-8 md:p-16 shadow-sm border border-border/60 overflow-hidden ">
        {/* ================= BÍ QUYẾT TẠO BACKGROUND GLOW ================= */}

        <div className="absolute top-0 left-0 w-80 h-80 bg-primary-light/30 rounded-full blur-[100px] pointer-events-none -translate-x-10 -translate-y-10" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none translate-x-20 translate-y-20" />

        {/* Bố cục 2 cột */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* ================= CỘT NỘI DUNG TRÁI (7 CỘT) ================= */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* 1. BADGE DỊCH VỤ - Sử dụng primary-light làm nền mờ và primary-dark/light làm chữ */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-light/12 text-primary-dark dark:text-primary-light text-xs font-bold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-primary dark:text-primary-light" />
              #1 Dịch vụ Chăm sóc Thú cưng tại VN
            </div>

            {/* 2. TIÊU ĐỀ CHÍNH (HERO H1) */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-foreground leading-[1.15] tracking-tight">
              Người bạn nhỏ khỏe mạnh,
              <br />
              {/* Điểm nhấn sử dụng màu Secondary (Coral Orange) cho cả 2 mode cực nổi bật */}
              <span className="text-secondary dark:text-secondary-light">
                Hạnh phúc trọn vẹn
              </span>
              <br />
              của bạn!
            </h1>

            {/* 3. ĐOẠN MÔ TẢ NGẮN - Chuyển sang màu muted-foreground phối hợp hài hòa */}
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl font-medium leading-relaxed">
              Chúng tôi cung cấp dịch vụ y tế chuẩn quốc tế, spa thư giãn và các
              sản phẩm dinh dưỡng khoa học để thú cưng của bạn luôn vui vẻ, khỏe
              mạnh.
            </p>

            {/* 4. HỆ THỐNG NÚT BẤM (CTA) */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto">
              {/* Nút chính: màu nền chủ đạo (primary), khi hover chuyển sang primary-dark */}
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground font-bold h-12 md:h-14 px-8 md:px-10 rounded-2xl text-base shadow-lg shadow-primary/20 transform hover:-translate-y-0.5 transition-all cursor-pointer w-full sm:w-auto">
                Đặt Lịch Khám Ngay
              </Button>
              {/* Nút phụ: Sử dụng màu nền nhẹ từ hệ thống, tương tác tinh tế */}
              <Button className="bg-background text-foreground border border-border font-bold h-12 md:h-14 px-8 md:px-10 rounded-2xl text-base hover:bg-muted/50 transform hover:-translate-y-0.5 transition-all cursor-pointer w-full sm:w-auto">
                Mua Sắm Sản Phẩm
              </Button>
            </div>

            {/* PHÂN CÁCH TRƯỚC STATS */}
            <div className="h-px bg-border/60 w-full my-6" />

            {/* 5. KHU VỰC STATS & SOCIAL PROOF */}
            <div className="grid grid-cols-3 gap-6 pt-2 max-w-md">
              {/* Stat 1 */}
              <div className="relative">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  15k+
                </h3>
                <p className="text-[11px] font-semibold text-muted-foreground mt-1">
                  Khách hàng tin dùng
                </p>
                {/* Đường dọc phân tách bằng màu biên border */}
                <div className="absolute right-0 top-1/4 h-1/2 w-px bg-border" />
              </div>

              {/* Stat 2 */}
              <div className="relative pl-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  50+
                </h3>
                <p className="text-[11px] font-semibold text-muted-foreground mt-1">
                  Bác sĩ chuyên khoa
                </p>
                {/* Đường dọc phân tách bằng màu biên border */}
                <div className="absolute right-0 top-1/4 h-1/2 w-px bg-border" />
              </div>

              {/* Stat 3 (Đánh giá sao) - Giữ màu vàng hổ phách đặc trưng cho Star */}
              <div className="pl-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  4.9
                </h3>
                <div className="flex gap-0.5 mt-1.5 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
              </div>
            </div>
          </div>

          {/* ================= CỘT HÌNH ẢNH PHẢI (5 CỘT) ================= */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none aspect-4/3 sm:aspect-square lg:aspect-[1.15]">
              {/* Viền ảnh bám sát theo màu nền card (bg-card), viền ngoài border */}
              <div className="w-full h-full rounded-[48px] overflow-hidden border-8 border-card shadow-xl relative bg-muted/30">
                <img
                  src="https://images.unsplash.com/photo-1581888227599-779811939961?q=80&w=800&auto=format&fit=crop"
                  alt="Bác Sĩ và Thú Cưng vui vẻ trong phòng khách ấm cúng"
                  className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
