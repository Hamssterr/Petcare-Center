import type { Metadata } from "next";
import "./globals.css";
import { Provider } from "./provider";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Ngân Phát - Hệ thống phòng khám thú y cao cấp",
  description:
    "Dịch vụ y tế, spa và sản phẩm dinh dưỡng chuẩn quốc tế cho thú cưng",
};

import { Toaster } from "sonner";

import { AuthProvider } from "@/components/protect-route/authProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <AuthProvider>
            <main className=" min-h-screen min-w-full bg-background overflow-hidden">
              <Provider>{children}</Provider>
            </main>
            <Toaster richColors position="top-right" />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
