"use client";

import { usePathname, useRouter } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { logoutApi } from "@/services/api/auth";
import { toast } from "sonner";

const routeTitles: Record<string, string> = {
  "/admin/banner": "Quản lý Banner & Carousel",
  "/admin/services": "Quản lý Danh sách Dịch vụ",
  "/admin/products": "Quản lý Sản phẩm",
  "/admin/blogs": "Quản lý Bài viết (Blog)",
  "/admin/users": "Quản lý Tài khoản",
  "/admin/settings": "Cài đặt hệ thống",
};

export function AdminNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const pageTitle = routeTitles[pathname] || "Hệ thống Quản trị";
  const avatarFallback = user?.name ? user.name.charAt(0).toUpperCase() : "A";

  const handleLogout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error("Lỗi khi đăng xuất API:", error);
    } finally {
      localStorage.removeItem("isLoggedIn");
      logout();
      toast.success("Đăng xuất thành công!");
      router.push("/");
    }
  };
  return (
    <header className="h-16 bg-background border-b border-border flex items-center px-6 justify-between sticky top-0 z-10">
      {/* Bên trái: Nút kích hoạt Sidebar và Tiêu đề động */}
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <h1 className="font-semibold text-lg transition-all duration-200">
          {pageTitle}
        </h1>
      </div>

      {/* Bên phải: Avatar Admin có Dropdown Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center border border-primary/20 hover:bg-primary/20 transition-colors focus:outline-none">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.name || ""}
                className="w-full h-full object-cover"
              />
            ) : (
              avatarFallback
            )}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">
                {user?.name || "User Example"}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {user?.email || "[EMAIL_ADDRESS]"}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link
                href="/admin/profile"
                className="cursor-pointer flex w-full items-center">
                <User className="mr-2 h-4 w-4" />
                <span>Thông tin cá nhân</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link
                href="/admin/settings"
                className="cursor-pointer flex w-full items-center">
                <Settings className="mr-2 h-4 w-4" />
                <span>Cài đặt tài khoản</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => handleLogout()}
            className="text-destructive focus:text-destructive cursor-pointer">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Đăng xuất</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
