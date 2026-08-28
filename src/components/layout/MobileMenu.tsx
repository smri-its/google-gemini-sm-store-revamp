"use client";

import Link from "next/link";
import { X, ChevronRight, Phone, MapPin, ShoppingBag, Heart, User } from "lucide-react";
import { MOCK_CATEGORIES } from "@/data/mockProducts";
import { useAuthStore } from "@/store/useAuthStore";

export function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { user, isLoggedIn } = useAuthStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-300">
        {/* Mobile Header */}
        <div className="p-4 bg-sm-blue text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-white text-sm-blue font-black italic text-lg px-2 py-0.5 rounded">
              SM
            </div>
            <span className="font-bold text-base tracking-tight uppercase">SM Store</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-white hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* User Greeting Bar */}
        <div className="bg-sm-navy text-white px-4 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sm-blue flex items-center justify-center font-bold text-sm">
            {isLoggedIn && user ? user.name.charAt(0) : <User className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-xs font-semibold">
              {isLoggedIn && user ? `Hello, ${user.name}` : "Welcome to SM Store"}
            </p>
            <Link
              href={isLoggedIn ? "/account" : "/login"}
              onClick={onClose}
              className="text-[11px] text-sm-yellow underline hover:text-white"
            >
              {isLoggedIn ? "Manage Profile & Orders" : "Sign In or Register"}
            </Link>
          </div>
        </div>

        {/* Scrollable Navigation List */}
        <div className="flex-1 overflow-y-auto py-2 px-4 space-y-4">
          {/* Departments Section */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Shop Departments
            </p>
            <div className="space-y-1">
              {MOCK_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?department=${cat.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-2.5 hover:bg-sm-sky/50 rounded-lg text-sm font-semibold text-gray-800"
                >
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-4 h-4 text-sm-blue" />
                    <span>{cat.name}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </Link>
              ))}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Quick Services Links */}
          <div className="space-y-1 text-sm font-medium text-gray-700">
            <Link
              href="/personal-shopper"
              onClick={onClose}
              className="flex items-center gap-2.5 p-2.5 hover:bg-sm-sky/50 rounded-lg"
            >
              <Phone className="w-4 h-4 text-sm-blue" />
              <span>Personal Shopper</span>
            </Link>
            <Link
              href="/store-locator"
              onClick={onClose}
              className="flex items-center gap-2.5 p-2.5 hover:bg-sm-sky/50 rounded-lg"
            >
              <MapPin className="w-4 h-4 text-sm-blue" />
              <span>SM Store Locations</span>
            </Link>
            <Link
              href="/account/wishlist"
              onClick={onClose}
              className="flex items-center gap-2.5 p-2.5 hover:bg-sm-sky/50 rounded-lg"
            >
              <Heart className="w-4 h-4 text-sm-blue" />
              <span>My Wishlist</span>
            </Link>
          </div>

          <hr className="border-gray-100" />

          {/* Auxiliary Pages */}
          <div className="space-y-1 text-xs text-gray-600 font-medium">
            <Link href="/products?sale=true" onClick={onClose} className="block p-2 hover:text-sm-blue">
              Promos &amp; Offers
            </Link>
            <Link href="/products?dept=Gifting" onClick={onClose} className="block p-2 hover:text-sm-blue">
              Gifting &amp; Registry
            </Link>
            <Link href="/news" onClick={onClose} className="block p-2 hover:text-sm-blue">
              News &amp; Stories
            </Link>
            <Link href="/careers" onClick={onClose} className="block p-2 hover:text-sm-blue">
              Careers at SM Store
            </Link>
          </div>
        </div>

        {/* Footer info in drawer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 text-center text-xs text-gray-500">
          Copyright &copy; 2026 SM Store. All rights reserved.
        </div>
      </div>
    </div>
  );
}
