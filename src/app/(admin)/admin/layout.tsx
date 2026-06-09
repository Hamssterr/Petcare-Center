import Link from "next/link";
import { AdminGuard } from "@/components/protect-route/admin-guard";
import { AppSidebar } from "@/components/app-sidebar";
// 1. Import thêm SidebarProvider và SidebarTrigger từ shadcn
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminNavbar } from "@/components/admin-navbar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AdminGuard>
      {/* 2. Bọc toàn bộ layout bằng SidebarProvider */}
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-muted/20">
          {/* Sidebar */}
          <AppSidebar />

          {/* Main content */}
          <div className="flex-1 flex flex-col">
            {/* Topbar */}
            <AdminNavbar />

            {/* Page Content */}
            <main className="p-6 md:p-8 flex-1 overflow-auto">{children}</main>
          </div>
        </div>
      </SidebarProvider>
    </AdminGuard>
  );
}
