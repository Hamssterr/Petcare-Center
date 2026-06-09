import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-[calc(100vh-64px)] w-full">{children}</main>
      <Footer />
    </>
  );
}
