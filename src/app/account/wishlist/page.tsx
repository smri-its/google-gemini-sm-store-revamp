"use client";

import Link from "next/link";
import { useWishlistStore } from "@/store/useWishlistStore";
import { ProductCard } from "@/components/product/ProductCard";
import { Heart, ShoppingBag } from "lucide-react";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlistStore();

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-sm-container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sm-red uppercase tracking-wider bg-red-50 px-3 py-1 rounded-full mb-2">
              <Heart className="w-3.5 h-3.5 fill-current" /> Saved Favorites
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              My Wishlist ({items.length})
            </h1>
          </div>

          {items.length > 0 && (
            <button
              onClick={clearWishlist}
              className="text-xs font-bold text-red-600 hover:underline"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-4 max-w-md mx-auto shadow-sm">
            <div className="w-16 h-16 mx-auto bg-red-50 rounded-full flex items-center justify-center text-sm-red">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Your wishlist is empty</h2>
            <p className="text-xs text-gray-500">
              Save items you love by tapping the heart icon on any product.
            </p>
            <Link
              href="/products"
              className="inline-block bg-sm-blue text-white text-xs font-bold py-2.5 px-6 rounded-full hover:bg-sm-blue-dark"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
