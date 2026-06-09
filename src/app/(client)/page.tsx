import HeroSection from "./_components/hero-section";
import { TopAdvertisement } from "./_components/top-advertisement";
import { WelcomeIntro } from "./_components/welcome-intro";
import { ServiceCarousel } from "./_components/service-carousel";
import { ProductList } from "./_components/product-list";
import Banner from "./_components/banner";

export default async function Home() {
  return (
    <div className="w-full flex flex-col items-center justify-center space-y-12 md:space-y-16 pb-20">
      <TopAdvertisement />
      <Banner />
      <HeroSection />
      <ServiceCarousel />

      {/* Group các danh mục sản phẩm lại cho gọn */}
      <div className="w-full space-y-16">
        <ProductList />
        <ProductList />
        <ProductList />
      </div>

      <WelcomeIntro />
    </div>
  );
}
