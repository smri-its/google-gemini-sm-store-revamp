import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function PromoGrid() {
  const promos = [
    {
      id: "promo-1",
      title: "Mini Karaoke Promo",
      subtitle: "Sing-along holiday bundles for the family",
      image: "/assets/images/promo-karaoke.svg",
      link: "/products?q=karaoke",
      badge: "BER MONTH EXCLUSIVE",
    },
    {
      id: "promo-2",
      title: "Buy Now, Pay Later",
      subtitle: "0% interest up to 12 months with SMAC",
      image: "/assets/images/promo-bnpl.svg",
      link: "/products?sale=true",
      badge: "HOLIDAY PERK",
    },
    {
      id: "promo-3",
      title: "3-Day Sale Weekend",
      subtitle: "Up to 50% OFF early Christmas items",
      image: "/assets/images/promo-3day.svg",
      link: "/products?sale=true",
      badge: "EARLY CHRISTMAS DEALS",
    },
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-sm-container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promos.map((promo) => (
            <Link
              key={promo.id}
              href={promo.link}
              className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 aspect-[16/9] border border-holiday-gold/30 flex flex-col justify-end p-6"
            >
              <Image
                src={promo.image}
                alt={promo.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-1 text-white">
                <span className="inline-flex items-center gap-1 bg-holiday-gold text-gray-900 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> {promo.badge}
                </span>
                <h3 className="text-xl font-black">{promo.title}</h3>
                <p className="text-xs text-holiday-cream font-medium">{promo.subtitle}</p>
                <div className="pt-2 flex items-center gap-1 text-xs font-bold text-holiday-gold group-hover:translate-x-1 transition-transform">
                  <span>Shop Offer</span> <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
