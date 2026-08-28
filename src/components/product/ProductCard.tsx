"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { Star, Heart, ShoppingBag, Check, Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { isInWishlist, toggleItem } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.sizes[0] || "Standard", product.colors[0]?.name || "Default");
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  // Determine Seasonal Badge
  let seasonalBadge = "BER MONTH PICK";
  if (product.discountPercentage && product.discountPercentage >= 28) {
    seasonalBadge = "HOLIDAY DEAL";
  } else if (product.department === "Beauty" || product.department === "Home") {
    seasonalBadge = "GIFT IDEA";
  } else if (product.isBestSeller) {
    seasonalBadge = "BEST SELLER";
  }

  return (
    <div className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden hover:shadow-2xl hover:shadow-sm-blue/15 hover:border-sm-blue/40 transition-all duration-500 flex flex-col justify-between relative hover:-translate-y-1">
      <div>
        {/* Image Container with Zoom Effect */}
        <div className="relative aspect-[4/5] w-full bg-slate-100 overflow-hidden">
          <Link href={`/products/${product.id}`} className="block w-full h-full">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </Link>

          {/* Floating Pill Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            <span className="bg-sm-blue/90 backdrop-blur-md text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md border border-white/20">
              {seasonalBadge}
            </span>
            {product.discountPercentage && (
              <span className="bg-holiday-gold text-gray-900 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shadow">
                -{product.discountPercentage}%
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistToggle}
            aria-label="Add to Wishlist"
            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-gray-700 hover:text-sm-red flex items-center justify-center shadow-lg backdrop-blur-md transition-all hover:scale-110"
          >
            <Heart className={`w-4 h-4 ${inWishlist ? "fill-sm-red text-sm-red" : ""}`} />
          </button>
        </div>

        {/* Content Details */}
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-extrabold uppercase text-sm-blue tracking-widest">
            <span>{product.brand}</span>
            <span className="text-slate-400 font-semibold">{product.department}</span>
          </div>

          <Link
            href={`/products/${product.id}`}
            className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-2 hover:text-sm-blue transition-colors leading-snug"
          >
            {product.name}
          </Link>

          {/* Star Rating */}
          <div className="flex items-center gap-1.5">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < Math.floor(product.rating) ? "fill-current" : "text-slate-200 fill-none"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-slate-400 font-bold">({product.reviewCount})</span>
          </div>

          {/* Price Block */}
          <div className="pt-1 flex items-baseline gap-2 flex-wrap">
            <span className="text-base sm:text-lg font-black text-gray-900 tracking-tight">
              ₱{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through font-semibold">
                ₱{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Quick Add CTA */}
      <div className="p-4 pt-0">
        <button
          onClick={handleQuickAdd}
          className={`w-full py-2.5 px-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
            added
              ? "bg-emerald-600 text-white shadow-emerald-600/20"
              : "bg-sm-blue hover:bg-sm-blue-dark text-white shadow-sm-blue/20 hover:scale-[1.02]"
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" /> Added to Shopping Bag
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag
            </>
          )}
        </button>
      </div>
    </div>
  );
}
