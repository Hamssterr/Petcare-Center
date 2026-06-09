"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { CalendarDays, Info } from "lucide-react"; // Thêm icon cho sinh động

const servicesList = [
  { value: "chua_benh", label: "Chữa bệnh", title: "Dịch vụ chữa bệnh" },
  { value: "spa", label: "Spa", title: "Dịch vụ làm đẹp cho thú cưng" },
  { value: "tiem_phong", label: "Tiêm phòng", title: "Dịch vụ tiêm chủng" },
  { value: "mua_ban", label: "Mua bán", title: "Dịch vụ mua bán phụ kiện" },
  { value: "hop_tac", label: "Hợp tác", title: "Hợp tác kinh doanh" },
  { value: "gop_y", label: "Góp ý", title: "Góp ý, báo lỗi" },
  { value: "khac", label: "Khác", title: "Khác" },
];

const petTypes = [
  { value: "cho", label: "Chó" },
  { value: "meo", label: "Mèo" },
  { value: "chim", label: "Chim" },
  { value: "khac", label: "Thú cưng khác" },
];

export const BookingService = () => {
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedPetType, setSelectedPetType] = useState<string>("");
  const [symptom, setSymptom] = useState<string>("");

  return (
    <div className="py-6 md:py-10 w-full max-w-4xl mx-auto px-4">
      {/* Container bọc ngoài: Nâng cấp border và padding shadow mềm mại hơn */}
      <div className="bg-card border border-border/60 p-6 md:p-10 rounded-2xl shadow-sm space-y-8">
        {/* Header của Form Đặt lịch */}
        <div className="space-y-1.5 border-b pb-5 border-border/60">
          <div className="flex items-center gap-2 text-primary">
            <CalendarDays className="h-6 w-6" />
            <h3 className="font-extrabold text-2xl tracking-tight text-foreground">
              Đặt lịch hẹn ngay
            </h3>
          </div>
          <p className="text-muted-foreground/80 text-sm md:text-base">
            Đặt lịch hẹn nhanh chóng để được tư vấn và chăm sóc bởi đội ngũ bác
            sĩ chuyên nghiệp
          </p>
        </div>

        {/* --- KHU VỰC FORM (Hỗ trợ Responsive tuyệt đối) --- */}
        <div className="space-y-5">
          {/* Hàng 1: Họ và tên (Full width) */}
          <div className="flex flex-col space-y-2 w-full">
            <label className="text-sm font-semibold text-foreground">
              Họ và tên
            </label>
            <Input
              placeholder="Nhập họ và tên của bạn"
              className="h-11 rounded-xl"
            />
          </div>

          {/* Hàng 2: Số điện thoại và Email (Responsive: Mobile dọc, Tablet trở lên ngang) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Số điện thoại
              </label>
              <Input
                type="tel"
                placeholder="Nhập số điện thoại"
                className="h-11 rounded-xl"
              />
            </div>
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
          </div>

          {/* Hàng 3: Ngày hẹn và Loại dịch vụ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Ngày hẹn
              </label>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full cursor-pointer h-11 rounded-xl "
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Dịch vụ yêu cầu
              </label>
              <Select
                value={selectedService}
                onValueChange={setSelectedService}>
                <SelectTrigger className="w-full h-11! rounded-xl">
                  <SelectValue placeholder="Chọn loại dịch vụ" />
                </SelectTrigger>
                <SelectContent position="popper" className="rounded-xl">
                  {servicesList.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Hàng 4: Triệu chứng và Loại động vật */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Triệu chứng / Tình trạng
              </label>
              <Input
                type="text"
                placeholder="Ví dụ: Bé bỏ ăn, sưng chân..."
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
                className="w-full h-11 rounded-xl"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Loại động vật (Thú cưng)
              </label>
              <Select
                value={selectedPetType}
                onValueChange={setSelectedPetType}>
                <SelectTrigger className="w-full h-11! rounded-xl">
                  <SelectValue placeholder="Chọn loài thú cưng" />
                </SelectTrigger>
                <SelectContent position="popper" className="rounded-xl">
                  {petTypes.map((pet) => (
                    <SelectItem key={pet.value} value={pet.value}>
                      {pet.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Nút gửi Đăng ký đặt lịch lịch lãm */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 gap-4 border-t border-border/40">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Info className="h-4 w-4 shrink-0 text-primary" />
            <span>
              Vui lòng đến đúng giờ hẹn để tránh phải chờ đợi lâu bạn nhé!
            </span>
          </div>
          <Button className="h-12 w-full sm:w-auto px-10 text-base font-bold rounded-xl shadow-md hover:shadow-lg transition-all bg-primary hover:bg-primary/90 text-primary-foreground">
            Xác nhận đặt lịch
          </Button>
        </div>
      </div>
    </div>
  );
};
