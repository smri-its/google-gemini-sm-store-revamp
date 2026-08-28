import { HeroBanner } from "@/components/home/HeroBanner";
import { ChristmasCountdown } from "@/components/home/ChristmasCountdown";
import { PromoGrid } from "@/components/home/PromoGrid";
import { VirtualLookBanner } from "@/components/home/VirtualLookBanner";
import { GiftGuide } from "@/components/home/GiftGuide";
import { BerMonthsPicks } from "@/components/home/BerMonthsPicks";
import { DepartmentSection } from "@/components/home/DepartmentSection";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ValueProps } from "@/components/home/ValueProps";
import { MOCK_PRODUCTS } from "@/data/mockProducts";

export default function HomePage() {
  const saleProducts = MOCK_PRODUCTS.filter((p) => p.isOnSale);
  const bestSellerProducts = MOCK_PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <div className="space-y-8 pb-16 bg-slate-50">
      {/* Sleek Hero Banner Slider */}
      <HeroBanner />

      {/* Real-time Christmas Countdown Timer */}
      <ChristmasCountdown />

      {/* Virtual Look Studio Interactive Banner */}
      <VirtualLookBanner />

      {/* Promos Grid */}
      <PromoGrid />

      {/* Seasonal Gift Guide Section with AI Gift Agent Banner */}
      <GiftGuide />

      {/* Early Christmas Deals & Ber Months Picks */}
      <BerMonthsPicks />

      {/* Department Grid */}
      <DepartmentSection />

      {/* Product Carousels */}
      <ProductCarousel
        title="AweSM Early Deals & Discounts"
        subtitle="Up to 30% OFF handpicked holiday items"
        products={saleProducts}
        viewAllLink="/products?sale=true"
      />
      <ProductCarousel
        title="Most Loved Best Sellers"
        subtitle="Philippine Christmas favorites for the family"
        products={bestSellerProducts}
        viewAllLink="/products"
      />

      {/* Value Proposition Highlights */}
      <ValueProps />
    </div>
  );
}
