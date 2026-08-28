"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { useCartStore } from "@/store/useCartStore";
import {
  Sparkles,
  Gift,
  Check,
  ShoppingBag,
  ArrowRight,
  RotateCcw,
  Bot,
  Star,
  CheckCircle2
} from "lucide-react";

interface GiftAgentProps {
  isModal?: boolean;
  onClose?: () => void;
}

export function GiftAgent({ isModal = false, onClose }: GiftAgentProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form State
  const [occasion, setOccasion] = useState<string>("");
  const [recipient, setRecipient] = useState<string>("");
  const [ageGroup, setAgeGroup] = useState<string>("");
  const [budget, setBudget] = useState<string>("");

  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const { addItem } = useCartStore();

  const handleOccasionSelect = (value: string) => {
    setOccasion(value);
    setStep(2);
  };

  const handleRecipientSelect = (value: string) => {
    setRecipient(value);
    setStep(3);
  };

  const handleAgeGroupSelect = (value: string) => {
    setAgeGroup(value);
    setStep(4);
  };

  const handleBudgetSelect = (value: string) => {
    setBudget(value);
    generateRecommendations(occasion, recipient, ageGroup, value);
    setStep(5);
  };

  const generateRecommendations = (
    occ: string,
    rec: string,
    age: string,
    bud: string
  ) => {
    let filtered = [...MOCK_PRODUCTS];

    // Filter by Recipient & Age
    if (rec === "boy" || rec === "girl" || age === "baby" || age === "kid") {
      filtered = filtered.filter(
        (p) => p.department === "Kids" || p.category.includes("Kids") || p.category.includes("Baby")
      );
    } else if (rec === "woman") {
      filtered = filtered.filter(
        (p) =>
          p.department === "Beauty" ||
          p.category.includes("Women") ||
          p.category.includes("Bags") ||
          p.department === "Home"
      );
    } else if (rec === "man") {
      filtered = filtered.filter(
        (p) =>
          p.category.includes("Men") ||
          p.department === "Tech" ||
          p.department === "Home"
      );
    }

    // Filter by Budget
    if (bud === "under500") {
      filtered = filtered.filter((p) => p.price <= 500);
    } else if (bud === "500-1000") {
      filtered = filtered.filter((p) => p.price >= 500 && p.price <= 1000);
    } else if (bud === "1000-2500") {
      filtered = filtered.filter((p) => p.price >= 1000 && p.price <= 2500);
    }

    // If matches are low, fallback to featured / best seller products
    if (filtered.length < 2) {
      filtered = MOCK_PRODUCTS.filter((p) => p.isFeatured || p.isBestSeller).slice(0, 4);
    }

    setRecommendedProducts(filtered.slice(0, 4));
  };

  const handleAddToCart = (product: Product) => {
    addItem(product, product.sizes[0] || "Standard", product.colors[0]?.name || "Default");
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const handleAddAllToCart = () => {
    recommendedProducts.forEach((p) => {
      addItem(p, p.sizes[0] || "Standard", p.colors[0]?.name || "Default");
    });
    const allAdded: Record<string, boolean> = {};
    recommendedProducts.forEach((p) => {
      allAdded[p.id] = true;
    });
    setAddedItems(allAdded);
  };

  const resetWizard = () => {
    setStep(1);
    setOccasion("");
    setRecipient("");
    setAgeGroup("");
    setBudget("");
    setRecommendedProducts([]);
    setAddedItems({});
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-2xl p-6 sm:p-8 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-sm-blue text-white flex items-center justify-center shadow-lg shadow-sm-blue/20">
            <Bot className="w-6 h-6 text-holiday-gold" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1 bg-sm-sky text-sm-blue font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-holiday-gold fill-holiday-gold" /> AI GIFT AGENT
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">
              SM Store Smart Gift Finder
            </h2>
          </div>
        </div>

        {step > 1 && step < 5 && (
          <button
            onClick={resetWizard}
            className="text-xs text-gray-400 hover:text-sm-blue font-bold flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Start Over
          </button>
        )}
      </div>

      {/* Progress Dots */}
      {step < 5 && (
        <div className="flex items-center justify-center gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === step
                  ? "w-8 bg-sm-blue"
                  : i < step
                  ? "w-2 bg-emerald-500"
                  : "w-2 bg-gray-200"
              }`}
            />
          ))}
        </div>
      )}

      {/* STEP 1: Occasion */}
      {step === 1 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-extrabold text-gray-900">
              1. What event or occasion is the gift for?
            </h3>
            <p className="text-xs text-gray-500">Select the celebration to tailor recommendations</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "🎄 Christmas & Ber Months", val: "christmas", desc: "Holiday gifts & festive surprises" },
              { label: "🎂 Birthday Party", val: "birthday", desc: "Fun & memorable birthday gifts" },
              { label: "🍼 Baby Shower / Welcome Baby", val: "baby", desc: "Soft essentials & adorable sets" },
              { label: "🎓 Graduation & Achievement", val: "graduation", desc: "Tech, accessories & reward gifts" },
              { label: "🎁 Just Because / Thank You", val: "just_because", desc: "Thoughtful everyday appreciation" },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => handleOccasionSelect(opt.val)}
                className="p-4 rounded-2xl border border-gray-200 text-left hover:border-sm-blue hover:bg-sm-sky/50 transition-all group"
              >
                <p className="text-xs font-black text-gray-900 group-hover:text-sm-blue">
                  {opt.label}
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Gender / Relationship */}
      {step === 2 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-extrabold text-gray-900">
              2. Is the gift for a boy, girl, man, or woman?
            </h3>
            <p className="text-xs text-gray-500">Helps us select the right styles and categories</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: "👦 Boy", val: "boy" },
              { label: "👧 Girl", val: "girl" },
              { label: "👨 Man / Male", val: "man" },
              { label: "👩 Woman / Female", val: "woman" },
              { label: "✨ Any / Unisex", val: "unisex" },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => handleRecipientSelect(opt.val)}
                className="p-4 rounded-2xl border border-gray-200 text-center hover:border-sm-blue hover:bg-sm-sky/50 transition-all font-bold text-xs text-gray-900 hover:text-sm-blue"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: Age Group */}
      {step === 3 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-extrabold text-gray-900">
              3. What is the recipient&apos;s age group?
            </h3>
            <p className="text-xs text-gray-500">Ensure age-appropriate gift suggestions</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { label: "👶 Baby / Toddler (0-3 yrs)", val: "baby" },
              { label: "🧒 Kid (4-12 yrs)", val: "kid" },
              { label: "🎒 Teen (13-17 yrs)", val: "teen" },
              { label: "👔 Adult (18-49 yrs)", val: "adult" },
              { label: "👓 Senior (50+ yrs)", val: "senior" },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => handleAgeGroupSelect(opt.val)}
                className="p-4 rounded-2xl border border-gray-200 text-center hover:border-sm-blue hover:bg-sm-sky/50 transition-all font-bold text-xs text-gray-900 hover:text-sm-blue"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 4: Budget Range */}
      {step === 4 && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-extrabold text-gray-900">
              4. What is your budget range?
            </h3>
            <p className="text-xs text-gray-500">Filter gift recommendations within your price preference</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Under ₱500", val: "under500" },
              { label: "₱500 - ₱1,000", val: "500-1000" },
              { label: "₱1,000 - ₱2,500", val: "1000-2500" },
              { label: "₱2,500+ / Luxury", val: "above2500" },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => handleBudgetSelect(opt.val)}
                className="p-4 rounded-2xl border border-gray-200 text-center hover:border-sm-blue hover:bg-sm-sky/50 transition-all font-bold text-xs text-gray-900 hover:text-sm-blue"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 5: Results / Recommended Products */}
      {step === 5 && (
        <div className="space-y-6 animate-in zoom-in-95 duration-300">
          <div className="bg-sm-sky/60 p-4 rounded-2xl border border-sm-blue/20 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase text-sm-blue bg-white px-2.5 py-0.5 rounded-full shadow-sm">
                AI MATCH COMPLETED
              </span>
              <h3 className="text-sm font-black text-gray-900 mt-1">
                Handpicked Gifts for You
              </h3>
              <p className="text-xs text-gray-600">
                Matched for {recipient} ({ageGroup}) for {occasion}
              </p>
            </div>

            <button
              onClick={handleAddAllToCart}
              className="py-2.5 px-4 bg-holiday-gold hover:bg-amber-400 text-gray-900 font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 shrink-0"
            >
              <ShoppingBag className="w-4 h-4" /> Add All to Bag
            </button>
          </div>

          {/* Recommended Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recommendedProducts.map((product) => {
              const isAdded = addedItems[product.id];
              return (
                <div
                  key={product.id}
                  className="p-4 rounded-2xl border border-gray-200 bg-white flex items-center gap-4 hover:shadow-lg transition-all"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 border shrink-0">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[10px] font-black text-sm-blue uppercase tracking-wider block">
                      {product.brand}
                    </span>
                    <Link
                      href={`/products/${product.id}`}
                      className="text-xs font-bold text-gray-900 line-clamp-1 hover:text-sm-blue"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs font-black text-gray-900">
                      ₱{product.price.toLocaleString()}
                    </p>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`mt-1 py-1.5 px-3 rounded-lg font-extrabold text-[10px] flex items-center gap-1 transition-all ${
                        isAdded
                          ? "bg-emerald-600 text-white"
                          : "bg-sm-blue text-white hover:bg-sm-blue-dark"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3 h-3" /> Added
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3 h-3" /> Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex justify-between items-center text-xs border-t border-gray-100">
            <button
              onClick={resetWizard}
              className="text-sm-blue font-bold hover:underline flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Try Another Gift Match
            </button>

            <Link
              href="/cart"
              className="bg-sm-blue text-white font-extrabold px-4 py-2 rounded-xl hover:bg-sm-blue-dark flex items-center gap-1"
            >
              View Shopping Bag &rarr;
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
