"use client";

import { useState } from "react";
import Link from "next/link";
import { MOCK_CATEGORIES } from "@/data/mockProducts";
import { ChevronDown, Sparkles, Gift, Tag, Bot, Shirt } from "lucide-react";

export function Navigation() {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const activeCategory = MOCK_CATEGORIES[activeCategoryIndex] || MOCK_CATEGORIES[0];

  return (
    <nav className="relative bg-white border-b border-gray-200 shadow-sm z-30">
      <div className="max-w-sm-container mx-auto px-4">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
          {/* All Departments Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setIsMegaMenuOpen(true)}
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            <button className="flex items-center gap-2 py-3 px-4 bg-sm-blue hover:bg-sm-blue-dark text-white font-black transition-colors rounded-t-lg">
              <span>All Departments</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {/* Mega Menu Dropdown */}
            {isMegaMenuOpen && (
              <div className="absolute top-full left-0 w-[800px] bg-white border border-gray-200 shadow-2xl rounded-b-2xl p-6 grid grid-cols-12 gap-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* Left Categories List (4 cols) */}
                <div className="col-span-4 border-r border-gray-100 pr-4 space-y-1">
                  {MOCK_CATEGORIES.map((cat, idx) => (
                    <button
                      key={cat.id}
                      onMouseEnter={() => setActiveCategoryIndex(idx)}
                      className={`w-full text-left py-2.5 px-3 rounded-xl transition-all flex items-center justify-between ${
                        idx === activeCategoryIndex
                          ? "bg-sm-sky text-sm-blue font-black shadow-sm"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] font-normal text-gray-400">
                        ({cat.itemCount})
                      </span>
                    </button>
                  ))}
                </div>

                {/* Right Subcategories Grid (8 cols) */}
                <div className="col-span-8 space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <h3 className="font-extrabold text-sm-blue text-sm">
                      {activeCategory.name}
                    </h3>
                    <Link
                      href={`/products?department=${activeCategory.department.toLowerCase()}`}
                      className="text-[11px] text-holiday-red font-bold hover:underline"
                    >
                      Shop All {activeCategory.name} &rarr;
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {(activeCategory.subcategories || []).map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/products?department=${activeCategory.department.toLowerCase()}&category=${sub.name}`}
                        className="p-3 rounded-xl bg-gray-50 hover:bg-sm-sky hover:text-sm-blue text-gray-700 font-semibold text-xs transition-colors border border-gray-100"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-5 font-bold text-gray-700">
            <Link href="/" className="hover:text-sm-blue transition-colors">
              HOME
            </Link>

            <Link
              href="/virtual-look"
              className="text-indigo-700 font-black flex items-center gap-1.5 hover:text-indigo-900 transition-colors bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              VIRTUAL LOOK
            </Link>

            <Link
              href="/gift-agent"
              className="text-sm-blue font-black flex items-center gap-1.5 hover:text-sm-blue-dark transition-colors bg-sm-sky px-3 py-1 rounded-full border border-sm-blue/20"
            >
              <Bot className="w-3.5 h-3.5 text-holiday-gold" />
              GIFT AGENT
            </Link>

            <Link
              href="/products?dept=BerMonths"
              className="text-holiday-red font-black flex items-center gap-1 hover:text-red-700 transition-colors bg-red-50 px-2.5 py-1 rounded-full border border-red-200"
            >
              <Sparkles className="w-3.5 h-3.5 text-holiday-gold fill-holiday-gold" />
              BER MONTHS
            </Link>

            <Link
              href="/products?dept=GiftGuide"
              className="text-amber-700 font-black flex items-center gap-1 hover:text-amber-800 transition-colors bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200"
            >
              <Gift className="w-3.5 h-3.5 text-amber-600" />
              GIFT GUIDE
            </Link>

            <Link href="/products" className="hover:text-sm-blue transition-colors">
              SHOP ALL
            </Link>

            <Link href="/products?sale=true" className="hover:text-sm-blue transition-colors flex items-center gap-1 text-sm-red font-black">
              <Tag className="w-3.5 h-3.5" />
              DEALS &amp; PROMOS
            </Link>
          </div>

          {/* Right Announcement Tag */}
          <div className="text-[11px] text-holiday-red font-black flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-holiday-gold" />
            <span>NATIONWIDE DELIVERY</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
