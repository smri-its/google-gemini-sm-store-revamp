"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { ArrowRight, Clock } from "lucide-react";

export function BerMonthsPicks() {
  const earlyDeals = MOCK_PRODUCTS.filter((p) => p.isOnSale || p.isFeatured).slice(0, 4);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Banner Header */}
        <div className="bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-holiday-gold/30">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 bg-holiday-gold text-gray-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
              <Clock className="w-3.5 h-3.5" /> Early Christmas Deals
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">
              Christmas Starts Early.
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 max-w-lg font-medium">
              Get ahead of the holiday rush with our handpicked Ber Months deals across Fashion, Home, Beauty, and Tech.
            </p>
          </div>

          <Link
            href="/products?sale=true"
            className="inline-flex items-center gap-2 bg-holiday-gold hover:bg-amber-400 text-gray-900 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg transition-all hover:scale-105 shrink-0"
          >
            Explore All Ber Months Deals <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {earlyDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
