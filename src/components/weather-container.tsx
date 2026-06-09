"use client";

import { WeatherData } from "@/types/weather";
import { WeatherInfo } from "./weather-info";
import { useState } from "react";
import { useGetWeatherQuery } from "@/hooks/useHook";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export const WeatherContainer = ({
  initialData,
}: {
  initialData: WeatherData | null;
}) => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [searchCity, setSearchCity] = useState("");
  const [activeCity, setActiveCity] = useState("");

  const { data, isLoading, isError, error } = useGetWeatherQuery(activeCity, {
    enabled: activeCity !== "",
    initialData: activeCity === "" ? (initialData ?? undefined) : undefined,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.warning("Vui lòng đăng nhập để tìm kiếm thời tiết!");
      router.push("/login");
      return;
    }
    if (searchCity.trim()) {
      setActiveCity(searchCity.trim());
    }
    setSearchCity("");
  };

  return (
    <div className="flex flex-col items-center w-full px-4">
      {/* Form Tìm kiếm */}
      <form onSubmit={handleSearch} className="flex gap-2 w-full max-w-md">
        <Input
          type="text"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          placeholder="Nhập tên thành phố..."
          className="flex-1"
        />

        <Button type="submit" variant="default" className="hover:opacity-90">
          Tìm kiếm
        </Button>
      </form>

      {/* Trạng thái Đang tải dữ liệu (Loading Skeleton) */}
      {isLoading && (
        // 🛠️ Đổi bg-gray-100 -> bg-muted, text-gray-500 -> text-muted-foreground
        // Thêm border border-border/50 để tiệp màu với WeatherInfo
        <div className="mt-6 p-6 bg-muted animate-pulse rounded-lg max-w-md w-full h-48 flex items-center justify-center text-muted-foreground border border-border/50 font-medium text-sm">
          Đang tải dữ liệu thời tiết...
        </div>
      )}

      {/* Trạng thái lỗi (Error) */}
      {isError && (
        // text-red-500 -> text-destructive (Biến màu báo lỗi chuẩn của Shadcn)
        <div className="mt-6 text-destructive font-medium text-sm border border-destructive/20 bg-destructive/10 px-4 py-3 rounded-lg max-w-md w-full text-center">
          Có lỗi xảy ra: {error?.message || "Không thể lấy dữ liệu"}
        </div>
      )}

      {/* Hiển thị thông tin thời tiết thành công */}
      {!isLoading && !isError && data && <WeatherInfo {...data} />}
    </div>
  );
};
