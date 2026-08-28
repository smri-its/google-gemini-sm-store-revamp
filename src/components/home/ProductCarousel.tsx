"use client";

import { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export function ProductCarousel({
  title,
  subtitle,
  products,
  viewAllLink = "/products",
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllLink?: string;
}) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 border-b border-gray-100 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sm-blue uppercase tracking-wider bg-sm-sky px-2.5 py-1 rounded-full mb-1">
              <Sparkles className="w-3.5 h-3.5 text-sm-yellow fill-sm-yellow" />
              aweSM Featured
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>

          <Link
            href={viewAllLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sm-blue hover:text-sm-blue-dark transition-colors group shrink-0"
          >
            <span>See All Products</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {products.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
