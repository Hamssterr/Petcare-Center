"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import {
  Building2,
  FileText,
  MapPin,
  Mail,
  Phone,
  Clock,
  MessageSquarePlus,
} from "lucide-react";

const title = [
  { label: "Chữa bệnh", title: "Dịch vụ chữa bệnh" },
  { label: "Spa", title: "Dịch vụ làm đẹp cho thú cưng" },
  { label: "Tiêm phòng", title: "Dịch vụ tiêm chủng" },
  { label: "Mua bán", title: "Dịch vụ mua bán phụ kiện" },
  { label: "Hợp tác", title: "Hợp tác kinh doanh" },
  { label: "Góp ý", title: "Góp ý, báo lỗi" },
  { label: "Khác", title: "Khác" },
];

export const ContactForm = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>("");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full pt-8 items-start">
      {/* LEFT: Form Section (7 Cột) */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-col space-y-1.5">
          <div className="flex items-center gap-2 text-primary">
            <MessageSquarePlus className="h-5 w-5" />
            <p className="font-extrabold text-primary text-xl tracking-tight ">
              Gửi tin nhắn cho thú y Ngân Phát
            </p>
          </div>
          <p className="text-muted-foreground/80 text-sm">
            Hỏi về sản phẩm, hợp tác kinh doanh, hoặc góp ý — chúng mình đọc
            hết!
          </p>
        </div>
        {/* FullName, Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-foreground">
              Họ tên
            </label>
            <Input
              placeholder="Nhập họ tên của bạn"
              className="h-11 rounded-xl"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-foreground">
              Số điện thoại
            </label>
            <Input
              placeholder="Nhập số điện thoại"
              className="h-11 rounded-xl"
            />
          </div>
        </div>
        {/* Email, Title */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-foreground">
              Email
            </label>
            <Input
              type="email"
              placeholder="email@example.com"
              className="h-11 rounded-xl"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-foreground">
              Chủ đề
            </label>
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-full h-11! rounded-xl">
                <SelectValue placeholder="Chọn chủ đề bạn quan tâm" />
              </SelectTrigger>
              <SelectContent position="popper" className="rounded-xl">
                {title.map((item) => (
                  <SelectItem key={item.label} value={item.label}>
                    {item.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {/* Content */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-semibold text-foreground">
            Lời nhắn
          </label>
          <textarea
            rows={4}
            placeholder="Nhập nội dung bạn cần hỗ trợ hoặc góp ý tại đây..."
            className="flex w-full rounded-xl border  bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none border-border/80"
          />
        </div>
        {/* Button Submit */}
        <div className="flex justify-end">
          <Button className="h-11 px-8 font-bold rounded-xl shadow-md hover:shadow-lg transition-all bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
            Gửi tin nhắn ngay
          </Button>
        </div>
      </div>

      {/* RIGHT: Contact Info Section (5 Cột) */}
      <div className="lg:col-span-5 bg-card border border-border/60 p-6 md:p-8 rounded-2xl shadow-sm space-y-6">
        <div className="border-b pb-4 border-border/60">
          <h5 className="font-extrabold text-lg text-foreground tracking-tight">
            Thông tin pháp lý & Liên hệ
          </h5>
          <p className="text-xs text-muted-foreground mt-0.5">
            Thông tin chính thức của hệ thống thú y Ngân Phát
          </p>
        </div>

        {/* Danh sách thông tin chi tiết */}
        <div className="space-y-4">
          {/* Tên tiệm */}
          <div className="flex gap-3 items-start">
            <Building2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-muted-foreground">
                Tên đơn vị
              </span>
              <span className="text-sm font-bold text-foreground">
                Hộ Kinh Doanh Thú Y Ngân Phát
              </span>
            </div>
          </div>

          {/* Mã số thuế */}
          <div className="flex gap-3 items-start">
            <FileText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-muted-foreground">
                Mã số thuế
              </span>
              <span className="text-sm font-medium text-foreground tracking-wider font-mono">
                0317XXXXXX
              </span>
            </div>
          </div>

          {/* Địa chỉ */}
          <div className="flex gap-3 items-start">
            <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-muted-foreground">
                Địa chỉ phòng khám
              </span>
              <span className="text-sm font-semibold text-foreground leading-relaxed">
                123 Đường Nguyễn Trãi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh
              </span>
            </div>
          </div>

          {/* Hotline */}
          <div className="flex gap-3 items-start">
            <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-muted-foreground">
                Hotline hỗ trợ 24/7
              </span>
              <span className="text-sm font-extrabold text-secondary tracking-wide">
                0123.456.789
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="flex gap-3 items-start">
            <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-muted-foreground">
                Email tiếp nhận
              </span>
              <span className="text-sm font-semibold text-foreground underline decoration-primary/30">
                nganphat@example.com
              </span>
            </div>
          </div>
        </div>

        {/* Phần trang trí thêm: Giờ làm việc */}
        <div className="pt-4 border-t border-border/60 flex items-center gap-3 text-xs text-muted-foreground">
          <Clock className="h-4 w-4 text-primary shrink-0" />
          <span>
            Thời gian làm việc:{" "}
            <strong className="text-foreground">7:00 - 20:00</strong> (Kể cả CN
            & Ngày lễ)
          </span>
        </div>
      </div>
    </div>
  );
};
