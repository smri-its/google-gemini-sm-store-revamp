"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Shirt, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";

export function VirtualLookBanner() {
  return (
    <section className="max-w-sm-container mx-auto px-4 sm:px-6 my-10">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sm-navy via-slate-900 to-sm-blue text-white p-8 sm:p-12 shadow-2xl border border-slate-800">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-sm-blue/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-4 h-4 fill-amber-300 animate-pulse" />
              <span>New Interactive Shopping Experience</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Mix, Match &amp; Preview Outfits with <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-white to-amber-200">Virtual Look Studio</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl">
              Select a Top, Shorts or Pants, and Bag to preview a full model ensemble in real time. Buy all 3 items together in 1 click!
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-200 pt-1">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real-time Model Preview
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Tops, Shorts/Pants &amp; Bags
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1-Click Full Look Cart
              </span>
            </div>

            <div className="pt-3">
              <Link
                href="/virtual-look"
                className="inline-flex items-center gap-3 bg-white hover:bg-slate-100 text-sm-blue font-extrabold px-8 py-4 rounded-2xl shadow-xl hover:shadow-white/20 transition-all hover:scale-105 text-base group"
              >
                <Shirt className="w-5 h-5 text-sm-blue" />
                <span>Try Virtual Look Studio</span>
                <ArrowRight className="w-5 h-5 text-sm-blue group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Visual Graphic Preview */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-xs aspect-[3/4] bg-white/10 backdrop-blur-xl rounded-3xl p-4 border border-white/20 shadow-2xl flex flex-col items-center justify-between group hover:rotate-1 transition-transform duration-300">
              <div className="w-full h-full relative rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center">
                <img
                  src="/assets/images/virtual-look/model-base.svg"
                  alt="Model Base Preview"
                  className="absolute inset-0 w-full h-full object-contain p-2"
                />
                <img
                  src="/assets/images/virtual-look/bottom-levis-jeans.svg"
                  alt="Bottom Overlay"
                  className="absolute inset-0 w-full h-full object-contain p-2"
                />
                <img
                  src="/assets/images/virtual-look/top-baleno-tee.svg"
                  alt="Top Overlay"
                  className="absolute inset-0 w-full h-full object-contain p-2"
                />
                <img
                  src="/assets/images/virtual-look/bag-parisian-crossbody.svg"
                  alt="Bag Overlay"
                  className="absolute inset-0 w-full h-full object-contain p-2"
                />
              </div>

              <div className="w-full mt-3 bg-white/20 backdrop-blur-md rounded-xl p-2.5 text-center">
                <p className="text-[11px] font-extrabold text-amber-300 uppercase tracking-widest">3-Piece Outfit Pair</p>
                <p className="text-xs font-black text-white">Baleno Tee + Levi's Jeans + Parisian Bag</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
