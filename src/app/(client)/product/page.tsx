import { Metadata } from "next";
import { TopAdvertisement } from "../_components/top-advertisement";
import { Category } from "./_components/category";
import { FilterBar } from "./_components/filterbar";
import { ProductList } from "./_components/product-list";

export const metadata: Metadata = {
  title: "Sản phẩm",
  description:
    "Dịch vụ y tế, spa và sản phẩm dinh dưỡng chuẩn quốc tế cho thú cưng",
};

interface ProductPageProps {
  searchParams: Promise<{ category?: string; sort?: string }>;
}

export default async function ProductPage({ searchParams }: ProductPageProps) {
  const params = await searchParams;
  const currentCategory = params?.category || "Tất cả";
  const currentSort = params?.sort || "default";
  return (
    <div className="w-full flex flex-col space-y-12 md:space-y-16 pb-20">
      <TopAdvertisement />
      <div className="container mx-auto px-4 w-full grid  grid-cols-1 lg:grid-cols-12">
        <aside className="lg:col-span-3 w-full border-border/40 pr-4">
          <Category activeCategory={currentCategory} />
        </aside>
        <main className="lg:col-span-9 w-full">
          <FilterBar activeSort={currentSort} />
          <ProductList category={currentCategory} sort={currentSort} />
        </main>
      </div>
    </div>
  );
}
