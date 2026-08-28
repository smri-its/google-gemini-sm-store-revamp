"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Bot,
  Snowflake,
  Sparkles
} from "lucide-react";

interface HeaderProps {
  onOpenMobileMenu?: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const cartItemsCount = useCartStore((state) => state.getTotalItems());
  const wishlistCount = useWishlistStore((state) => state.items.length);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm transition-all">
      <div className="max-w-sm-container mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between gap-4 lg:gap-8">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="relative w-36 h-10 transition-transform group-hover:scale-105 duration-300">
              <div className="flex items-center gap-1.5 h-full">
                <div className="w-9 h-9 rounded-2xl bg-sm-blue text-white flex items-center justify-center font-black text-xl shadow-md shadow-sm-blue/30 group-hover:bg-sm-blue-dark transition-colors">
                  SM
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-lg font-black tracking-tight text-gray-900">THE SM STORE</span>
                  <span className="text-[9px] font-extrabold text-sm-blue tracking-widest uppercase flex items-center gap-1">
                    <Snowflake className="w-2.5 h-2.5 text-sky-400" /> OFFICIAL MALL
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Search Bar - Sleek Floating Pill */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-2xl relative"
          >
            <div className="relative w-full group">
              <input
                type="text"
                placeholder="Search products, brands, or categories in SM Store..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-28 py-2.5 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm font-semibold text-gray-900 placeholder-gray-400 rounded-full border border-slate-200 focus:border-sm-blue focus:ring-4 focus:ring-sm-blue/10 outline-none transition-all shadow-inner"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-sm-blue transition-colors" />

              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-sm-blue hover:bg-sm-blue-dark text-white font-extrabold text-xs rounded-full shadow-md transition-all duration-200 hover:scale-105"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Virtual Look Quick Link */}
            <Link
              href="/virtual-look"
              className="hidden lg:flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-black px-3.5 py-2 rounded-full shadow-md shadow-blue-500/20 transition-all hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300 animate-pulse" />
              <span>Virtual Look</span>
            </Link>

            {/* Gift Agent Quick Pill */}
            <Link
              href="/gift-agent"
              className="hidden xl:flex items-center gap-1.5 bg-sm-sky hover:bg-blue-100 text-sm-blue text-xs font-black px-3.5 py-2 rounded-full border border-sm-blue/20 transition-all hover:scale-105 shadow-sm"
            >
              <Bot className="w-4 h-4 text-sm-blue" />
              <span>AI Gift Agent</span>
            </Link>

            {/* Account Link */}
            <Link
              href="/account"
              className="p-2 rounded-full hover:bg-slate-100 text-gray-700 hover:text-sm-blue transition-colors relative flex items-center gap-1 text-xs font-bold"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Account</span>
            </Link>

            {/* Wishlist Link */}
            <Link
              href="/account/wishlist"
              className="p-2 rounded-full hover:bg-slate-100 text-gray-700 hover:text-sm-blue transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-sm-red text-white font-extrabold text-[10px] rounded-full flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag Button */}
            <Link
              href="/cart"
              className="p-2.5 rounded-2xl bg-sm-blue text-white hover:bg-sm-blue-dark transition-all flex items-center gap-2 shadow-lg shadow-sm-blue/25 hover:scale-105"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="font-black text-xs hidden sm:inline">Bag</span>
              <span className="bg-white text-sm-blue font-black text-xs px-2 py-0.5 rounded-full shadow-inner">
                {cartItemsCount}
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={onOpenMobileMenu}
              className="md:hidden p-2 rounded-xl hover:bg-slate-100 text-gray-700"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <form
          onSubmit={handleSearchSubmit}
          className="mt-3 md:hidden relative"
        >
          <input
            type="text"
            placeholder="Search products in SM Store..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-100 text-xs font-semibold text-gray-900 rounded-full border border-slate-200 focus:outline-none"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </form>
      </div>
    </header>
  );
}
