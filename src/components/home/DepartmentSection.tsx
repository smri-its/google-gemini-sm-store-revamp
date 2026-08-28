import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function DepartmentSection() {
  const departments = [
    {
      name: "SM FASHION",
      subtitle: "Festive Apparel & Accessories",
      image: "/assets/images/category-fashion.svg",
      link: "/products?department=fashion",
    },
    {
      name: "SM KIDS & BABY",
      subtitle: "Christmas Toys & Outfits",
      image: "/assets/images/category-kids.svg",
      link: "/products?department=kids",
    },
    {
      name: "SM HOME",
      subtitle: "Holiday Living & Bedding",
      image: "/assets/images/category-home.svg",
      link: "/products?department=home",
    },
    {
      name: "SM BEAUTY",
      subtitle: "Gift Sets & Skincare",
      image: "/assets/images/category-beauty.svg",
      link: "/products?department=beauty",
    },
  ];

  return (
    <section className="py-10 bg-white">
      <div className="max-w-sm-container mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              SHOP BY DEPARTMENT
            </h2>
            <p className="text-xs text-gray-500 font-medium">Explore curated Ber Months collections across SM Store</p>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold text-holiday-red hover:underline flex items-center gap-1"
          >
            All Departments &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {departments.map((dept) => (
            <Link
              key={dept.name}
              href={dept.link}
              className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 aspect-[4/5] border border-gray-200 flex flex-col justify-end p-4"
            >
              <Image
                src={dept.image}
                alt={dept.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1 text-white">
                <h3 className="text-base font-black tracking-tight">{dept.name}</h3>
                <p className="text-xs text-gray-300 font-medium">{dept.subtitle}</p>
                <div className="pt-1 flex items-center gap-1 text-[11px] font-bold text-holiday-gold group-hover:translate-x-1 transition-transform">
                  <span>Explore Now</span> <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
