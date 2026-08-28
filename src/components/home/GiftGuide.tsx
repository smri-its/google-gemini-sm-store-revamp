"use client";

import Link from "next/link";
import { Gift, ArrowRight, Bot, Sparkles } from "lucide-react";

export function GiftGuide() {
  const priceTiers = [
    { title: "Gifts Under ₱500", link: "/products?maxPrice=500", badge: "Budget Friendly" },
    { title: "Gifts Under ₱1,000", link: "/products?maxPrice=1000", badge: "Popular Choice" },
    { title: "Premium Gifts", link: "/products?minPrice=1000", badge: "Luxury Picks" },
  ];

  const recipientCategories = [
    { name: "For Her", dept: "fashion", icon: "💄", color: "bg-sm-sky border-sm-blue/20 text-sm-blue" },
    { name: "For Him", dept: "fashion", icon: "👔", color: "bg-sm-sky border-sm-blue/20 text-sm-blue" },
    { name: "For Kids", dept: "kids", icon: "🧸", color: "bg-amber-50 border-amber-200 text-amber-900" },
    { name: "For Family & Home", dept: "home", icon: "🏡", color: "bg-emerald-50 border-emerald-200 text-emerald-900" },
  ];

  return (
    <section className="py-10 bg-sm-sky/40 border-y border-sm-blue/10">
      <div className="max-w-sm-container mx-auto px-4 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-sm-blue font-black text-xs uppercase tracking-widest bg-sm-sky px-3.5 py-1 rounded-full border border-sm-blue/20 mb-2">
            <Gift className="w-3.5 h-3.5 text-holiday-gold fill-holiday-gold" />
            HOLIDAY GIFT GUIDE
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
            GIFTS FOR EVERYONE
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1 font-medium">
            Find the perfect Philippine Christmas gifts for family, friends, and loved ones.
          </p>
        </div>

        {/* AI Gift Agent CTA Banner */}
        <div className="bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-holiday-gold/30">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0">
              <Bot className="w-7 h-7 text-holiday-gold" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-holiday-gold bg-white/10 px-2.5 py-0.5 rounded-full tracking-wider">
                SMART GIFT FINDER
              </span>
              <h3 className="text-lg font-black mt-1">Not sure what to buy?</h3>
              <p className="text-xs text-blue-100 font-medium">
                Answer 4 simple questions and our Gift Agent will match perfect products for your recipient.
              </p>
            </div>
          </div>

          <Link
            href="/gift-agent"
            className="py-3 px-6 bg-holiday-gold hover:bg-amber-400 text-gray-900 font-extrabold text-xs rounded-full shadow-lg transition-all hover:scale-105 shrink-0 flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" /> Ask AI Gift Agent <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Price Tiers Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {priceTiers.map((tier) => (
            <Link
              key={tier.title}
              href={tier.link}
              className="group bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl hover:border-sm-blue transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase text-sm-blue bg-sm-sky border border-sm-blue/10 px-2.5 py-0.5 rounded-full">
                  {tier.badge}
                </span>
                <h3 className="text-xl font-black text-gray-900 group-hover:text-sm-blue transition-colors">
                  {tier.title}
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  Curated quality finds from SM Store for early Christmas shoppers.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-sm-blue">
                <span>Shop This Price Tier</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-holiday-gold" />
              </div>
            </Link>
          ))}
        </div>

        {/* Recipient Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {recipientCategories.map((cat) => (
            <Link
              key={cat.name}
              href={`/products?department=${cat.dept}`}
              className={`p-4 rounded-2xl border text-center transition-all hover:scale-105 shadow-sm ${cat.color}`}
            >
              <div className="text-3xl mb-1">{cat.icon}</div>
              <p className="text-sm font-black tracking-tight">{cat.name}</p>
              <span className="text-[10px] font-bold opacity-80 uppercase">Browse Collection &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
