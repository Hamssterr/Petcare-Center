import { Metadata } from "next";
import { TopAdvertisement } from "../_components/top-advertisement";
import { ServiceCategoryList } from "./_components/service-category-list";
import { WelcomeIntro } from "../_components/welcome-intro";
import { BlogService } from "./_components/blog-service";
import { BookingService } from "./_components/booking-service";

export const metadata: Metadata = {
  title: "Dịch vụ",
  description:
    "Dịch vụ y tế, spa và sản phẩm dinh dưỡng chuẩn quốc tế cho thú cưng",
};

export default async function ServicePage() {
  return (
    <div className="w-full flex flex-col space-y-12 md:space-y-16 pb-20">
      <TopAdvertisement />
      <div className="container mx-auto px-4 w-full flex flex-col space-y-8">
        <WelcomeIntro />
        <ServiceCategoryList />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-1 lg:col-span-7">
            <BlogService />
          </div>
          <div className="col-span-1 lg:col-span-5">
            <BookingService />
          </div>
        </div>
      </div>
    </div>
  );
}
