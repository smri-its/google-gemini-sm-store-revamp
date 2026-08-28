"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LOOK_TOPS, LOOK_BOTTOMS, LOOK_BAGS, VirtualLookItem } from "@/data/mockProducts";
import { useCartStore } from "@/store/useCartStore";
import {
  Shirt,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  Shuffle,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  Plus,
  Info,
} from "lucide-react";

export default function VirtualLookPage() {
  const [selectedTop, setSelectedTop] = useState<VirtualLookItem>(LOOK_TOPS[0]);
  const [selectedBottom, setSelectedBottom] = useState<VirtualLookItem>(LOOK_BOTTOMS[0]);
  const [selectedBag, setSelectedBag] = useState<VirtualLookItem>(LOOK_BAGS[0]);

  const [topSize, setTopSize] = useState<string>("M");
  const [bottomSize, setBottomSize] = useState<string>("32x32");

  const [activeTab, setActiveTab] = useState<"top" | "bottom" | "bag">("top");
  const [addedToast, setAddedToast] = useState(false);

  const addItem = useCartStore((state) => state.addItem);

  const subtotal = selectedTop.price + selectedBottom.price + selectedBag.price;
  const originalTotal = (selectedTop.originalPrice || selectedTop.price) +
    (selectedBottom.originalPrice || selectedBottom.price) +
    (selectedBag.originalPrice || selectedBag.price);
  const bundleSavings = Math.max(0, originalTotal - subtotal);

  const handleRandomize = () => {
    const randomTop = LOOK_TOPS[Math.floor(Math.random() * LOOK_TOPS.length)];
    const randomBottom = LOOK_BOTTOMS[Math.floor(Math.random() * LOOK_BOTTOMS.length)];
    const randomBag = LOOK_BAGS[Math.floor(Math.random() * LOOK_BAGS.length)];

    setSelectedTop(randomTop);
    setSelectedBottom(randomBottom);
    setSelectedBag(randomBag);

    setTopSize(randomTop.sizes[0] || "M");
    setBottomSize(randomBottom.sizes[0] || "32x32");
  };

  const handleAddFullLookToBag = () => {
    // Add top
    addItem(selectedTop, topSize, selectedTop.colors[0]?.name || "Default");
    // Add bottom
    addItem(selectedBottom, bottomSize, selectedBottom.colors[0]?.name || "Default");
    // Add bag
    addItem(selectedBag, "One Size", selectedBag.colors[0]?.name || "Default");

    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sm-blue/10 text-sm-blue font-bold text-xs uppercase tracking-wider border border-sm-blue/20">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>Interactive Virtual Outfit Builder</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Virtual Look <span className="text-sm-blue">Studio</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Select your favorite Top, Shorts or Pants, and Bag to preview a full model outfit combination in real-time. Buy the entire look in 1 click!
          </p>
        </div>

        {/* Studio Main Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Model Visualizer (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-6 sticky top-24">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Live Model Canvas</span>
              </div>
              <button
                onClick={handleRandomize}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sm-blue hover:text-sm-navy bg-sm-sky/60 hover:bg-sm-sky px-3 py-1.5 rounded-xl transition-all"
                title="Randomize outfit combination"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Shuffle Look</span>
              </button>
            </div>

            {/* Model Preview Canvas with Stacked Overlays */}
            <div className="relative w-full aspect-[4/5] bg-gradient-to-b from-sky-50 via-slate-50 to-blue-50/50 rounded-2xl border border-sky-100 overflow-hidden flex items-center justify-center group shadow-inner">
              
              {/* Layer 1: Base Mannequin Frame */}
              <div className="absolute inset-0 w-full h-full p-4 flex items-center justify-center">
                <img
                  src="/assets/images/virtual-look/model-base.svg"
                  alt="Model Base Frame"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Layer 2: Selected Bottom (Shorts/Pants) Layer */}
              {selectedBottom && (
                <div className="absolute inset-0 w-full h-full p-4 flex items-center justify-center transition-all duration-300 transform">
                  <img
                    src={selectedBottom.overlayImage}
                    alt={selectedBottom.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              {/* Layer 3: Selected Top Layer */}
              {selectedTop && (
                <div className="absolute inset-0 w-full h-full p-4 flex items-center justify-center transition-all duration-300 transform">
                  <img
                    src={selectedTop.overlayImage}
                    alt={selectedTop.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              {/* Layer 4: Selected Bag Layer */}
              {selectedBag && (
                <div className="absolute inset-0 w-full h-full p-4 flex items-center justify-center transition-all duration-300 transform">
                  <img
                    src={selectedBag.overlayImage}
                    alt={selectedBag.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              {/* Floating Badge Tags on Preview */}
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5 justify-center">
                <span className="bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-800 shadow-sm border border-slate-200/60 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  {selectedTop.brand}
                </span>
                <span className="bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-800 shadow-sm border border-slate-200/60 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                  {selectedBottom.brand}
                </span>
                <span className="bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-800 shadow-sm border border-slate-200/60 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  {selectedBag.brand}
                </span>
              </div>
            </div>

            {/* Current Look Summary Pills */}
            <div className="space-y-2.5 pt-2">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Active Outfit Setup</h3>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">1. Top</p>
                  <p className="font-bold text-slate-800 truncate">{selectedTop.brand}</p>
                  <p className="text-sm-blue font-extrabold">₱{selectedTop.price.toLocaleString()}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">2. Bottom</p>
                  <p className="font-bold text-slate-800 truncate">{selectedBottom.brand}</p>
                  <p className="text-sm-blue font-extrabold">₱{selectedBottom.price.toLocaleString()}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">3. Bag</p>
                  <p className="font-bold text-slate-800 truncate">{selectedBag.brand}</p>
                  <p className="text-sm-blue font-extrabold">₱{selectedBag.price.toLocaleString()}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Item Pickers & Tabs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Category Tab Switcher */}
            <div className="flex p-1.5 bg-slate-200/70 rounded-2xl gap-1">
              <button
                onClick={() => setActiveTab("top")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  activeTab === "top"
                    ? "bg-white text-sm-blue shadow-md font-extrabold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Shirt className="w-4 h-4" />
                <span>1. Select Top</span>
                {selectedTop && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              </button>

              <button
                onClick={() => setActiveTab("bottom")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  activeTab === "bottom"
                    ? "bg-white text-sm-blue shadow-md font-extrabold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M6 2h12a1 1 0 0 1 1 1v20a1 1 0 0 1-1.447.894L12 21.382l-4.553 2.512A1 1 0 0 1 6 23V3a1 1 0 0 1 1-1z" opacity="0.3" />
                  <path d="M8 2h8v8H8z" />
                </svg>
                <span>2. Shorts/Pants</span>
                {selectedBottom && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              </button>

              <button
                onClick={() => setActiveTab("bag")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  activeTab === "bag"
                    ? "bg-white text-sm-blue shadow-md font-extrabold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>3. Select Bag</span>
                {selectedBag && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
              </button>
            </div>

            {/* TAB CONTENT 1: TOPS */}
            {activeTab === "top" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                    <Shirt className="w-5 h-5 text-sm-blue" />
                    <span>Choose a Top ({LOOK_TOPS.length} available)</span>
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span>Size:</span>
                    <select
                      value={topSize}
                      onChange={(e) => setTopSize(e.target.value)}
                      className="bg-white border border-slate-300 rounded-lg px-2.5 py-1 font-bold text-slate-800"
                    >
                      {selectedTop.sizes.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {LOOK_TOPS.map((item) => {
                    const isSelected = selectedTop.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedTop(item)}
                        className={`cursor-pointer rounded-2xl p-4 transition-all duration-200 bg-white border-2 flex flex-col justify-between relative ${
                          isSelected
                            ? "border-sm-blue ring-4 ring-sm-blue/10 shadow-lg scale-[1.02]"
                            : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-3 right-3 bg-sm-blue text-white rounded-full p-0.5">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                        )}
                        <div className="space-y-3">
                          <div className="w-full aspect-square bg-slate-50 rounded-xl p-2 flex items-center justify-center">
                            <img
                              src={item.images[0]}
                              alt={item.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-sm-blue uppercase tracking-wider">{item.brand}</span>
                            <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">{item.name}</h4>
                          </div>
                        </div>

                        <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-extrabold text-slate-900">₱{item.price.toLocaleString()}</span>
                            {item.originalPrice && (
                              <span className="text-[10px] text-slate-400 line-through">₱{item.originalPrice}</span>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isSelected ? "bg-sm-blue text-white" : "bg-slate-100 text-slate-600"}`}>
                            {isSelected ? "Selected" : "Select"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: BOTTOMS */}
            {activeTab === "bottom" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                    <span>Choose Shorts or Pants ({LOOK_BOTTOMS.length} available)</span>
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span>Size:</span>
                    <select
                      value={bottomSize}
                      onChange={(e) => setBottomSize(e.target.value)}
                      className="bg-white border border-slate-300 rounded-lg px-2.5 py-1 font-bold text-slate-800"
                    >
                      {selectedBottom.sizes.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {LOOK_BOTTOMS.map((item) => {
                    const isSelected = selectedBottom.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedBottom(item)}
                        className={`cursor-pointer rounded-2xl p-4 transition-all duration-200 bg-white border-2 flex flex-col justify-between relative ${
                          isSelected
                            ? "border-sm-blue ring-4 ring-sm-blue/10 shadow-lg scale-[1.02]"
                            : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-3 right-3 bg-sm-blue text-white rounded-full p-0.5">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                        )}
                        <div className="space-y-3">
                          <div className="w-full aspect-square bg-slate-50 rounded-xl p-2 flex items-center justify-center">
                            <img
                              src={item.images[0]}
                              alt={item.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-sm-blue uppercase tracking-wider">{item.brand}</span>
                            <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">{item.name}</h4>
                          </div>
                        </div>

                        <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-extrabold text-slate-900">₱{item.price.toLocaleString()}</span>
                            {item.originalPrice && (
                              <span className="text-[10px] text-slate-400 line-through">₱{item.originalPrice}</span>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isSelected ? "bg-sm-blue text-white" : "bg-slate-100 text-slate-600"}`}>
                            {isSelected ? "Selected" : "Select"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: BAGS */}
            {activeTab === "bag" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-sm-blue" />
                    <span>Choose a Bag ({LOOK_BAGS.length} available)</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {LOOK_BAGS.map((item) => {
                    const isSelected = selectedBag.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedBag(item)}
                        className={`cursor-pointer rounded-2xl p-4 transition-all duration-200 bg-white border-2 flex flex-col justify-between relative ${
                          isSelected
                            ? "border-sm-blue ring-4 ring-sm-blue/10 shadow-lg scale-[1.02]"
                            : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-3 right-3 bg-sm-blue text-white rounded-full p-0.5">
                            <CheckCircle2 className="w-5 h-5" />
                          </div>
                        )}
                        <div className="space-y-3">
                          <div className="w-full aspect-square bg-slate-50 rounded-xl p-2 flex items-center justify-center">
                            <img
                              src={item.images[0]}
                              alt={item.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold text-sm-blue uppercase tracking-wider">{item.brand}</span>
                            <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">{item.name}</h4>
                          </div>
                        </div>

                        <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-extrabold text-slate-900">₱{item.price.toLocaleString()}</span>
                            {item.originalPrice && (
                              <span className="text-[10px] text-slate-400 line-through">₱{item.originalPrice}</span>
                            )}
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isSelected ? "bg-sm-blue text-white" : "bg-slate-100 text-slate-600"}`}>
                            {isSelected ? "Selected" : "Select"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* BUNDLE SUMMARY & PURCHASE CARD */}
            <div className="bg-gradient-to-br from-slate-900 via-sm-navy to-slate-900 text-white rounded-3xl p-6 shadow-2xl space-y-5 border border-slate-800">
              
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Full Outfit Bundle</span>
                    {bundleSavings > 0 && (
                      <span className="bg-emerald-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                        Save ₱{bundleSavings.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-black text-white mt-1">Total Outfit Price</h3>
                </div>

                <div className="text-right">
                  <div className="text-2xl sm:text-3xl font-black text-white">
                    ₱{subtotal.toLocaleString()}
                  </div>
                  {originalTotal > subtotal && (
                    <p className="text-xs text-slate-400 line-through">₱{originalTotal.toLocaleString()}</p>
                  )}
                </div>
              </div>

              {/* Toast Feedback Message */}
              {addedToast && (
                <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-bold rounded-2xl p-3 flex items-center gap-2 animate-bounce">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Success! Added Top, Shorts/Pants, and Bag to your shopping bag!</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={handleAddFullLookToBag}
                  className="flex-1 bg-sm-blue hover:bg-blue-600 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-3 text-base group"
                >
                  <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Buy Full Look (3 Items)</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <Link
                  href="/cart"
                  className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center text-sm"
                >
                  View Cart
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-slate-300 pt-2 border-t border-white/5">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Official SM Store Items</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-4 h-4 text-sky-400" />
                  <span>30-Day Easy Returns</span>
                </div>
                <div className="flex items-center gap-1.5 col-span-2 sm:col-span-1">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Mix & Match Anywhere</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
