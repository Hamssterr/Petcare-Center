import { Metadata } from "next";
import { TopAdvertisement } from "../_components/top-advertisement";

import { ContactHeader } from "./_components/contact-header";
import { ContactForm } from "./_components/contact-form";

export const metadata: Metadata = {
  title: "Liên hệ",
  description:
    "Dịch vụ y tế, spa và sản phẩm dinh dưỡng chuẩn quốc tế cho thú cưng",
};
export default function ContactPage() {
  return (
    <div className="w-full flex flex-col space-y-12 md:space-y-16 pb-20">
      <TopAdvertisement />
      <div className="container mx-auto px-4 w-full flex flex-col ">
        <ContactHeader />
        <ContactForm />
      </div>
    </div>
  );
}
