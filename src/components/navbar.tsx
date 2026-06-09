"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import { logoutApi } from "@/services/api/auth";
import { toast } from "sonner";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Cart } from "./cart";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản phẩm", href: "/product" },
  { label: "Dịch vụ", href: "/service" },
  { label: "Liên hệ", href: "/contact" },
];

export const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();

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
    <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-1 items-center">
          <Link href="/" className="text-xl font-bold tracking-tight">
            MY<span className="text-primary">Logo</span>
          </Link>
        </div>
        {/* Menu content */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-base font-medium transition-all duration-300 ease-in-out hover:text-primary hover:translate-y-[-2px] ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full animate-in fade-in zoom-in-95 duration-300"></span>
                )}
              </Link>
            );
          })}
        </div>
        {/* Right side */}
        <div className="flex flex-1 items-center gap-4 justify-end">
          <ThemeToggle />
          <Cart />

          {/* Desktop Auth Section */}
          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm font-medium">
                Hi, {user.name || user.email}
              </span>
              <Button
                className="hover:scale-105 duration-300"
                variant={"destructive"}
                onClick={handleLogout}>
                Đăng xuất
              </Button>
            </div>
          ) : (
            <div className="hidden md:block">
              <Button
                className="hover:scale-105 duration-300"
                variant={"default"}
                asChild>
                <Link href="/login">Đăng nhập</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="h-full flex flex-col">
                <SheetHeader>
                  <SheetTitle className="text-left">Navigation</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col flex-1 mt-8 justify-between">
                  <div className="flex flex-col space-y-4 items-center">
                    {navItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="w-full text-center text-lg font-medium text-muted-foreground py-2 rounded-md transition-all duration-200 hover:text-primary hover:bg-primary/10">
                        {item.label}
                      </Link>
                    ))}
                  </div>

                  <div className="w-full space-y-4 pb-4">
                    <hr className="w-full" />
                    {user ? (
                      <div className="space-y-2 text-center">
                        <div className="text-sm font-medium text-muted-foreground">
                          Xin chào, {user.name || user.email}
                        </div>
                        <Button
                          className="w-full"
                          variant="destructive"
                          onClick={handleLogout}>
                          Đăng xuất
                        </Button>
                      </div>
                    ) : (
                      <Button className="w-full" asChild>
                        <Link href="/login">Login</Link>
                      </Button>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};
