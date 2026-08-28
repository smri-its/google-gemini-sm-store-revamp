"use client";

import { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { ProductCard } from "@/components/product/ProductCard";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import {
  Star,
  Heart,
  ShoppingBag,
  Truck,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Minus,
  Plus,
  Check,
  ArrowRight
} from "lucide-react";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const product = MOCK_PRODUCTS.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "shipping">("details");
  const [added, setAdded] = useState(false);

  const { addItem } = useCartStore();
  const { isInWishlist, toggleItem } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    router.push("/checkout");
  };

  // Related Products
  const relatedProducts = MOCK_PRODUCTS.filter(
    (p) => p.department === product.department && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-sm-blue">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <Link href={`/products?department=${product.department.toLowerCase()}`} className="hover:text-sm-blue">
            {product.department}
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="font-semibold text-gray-800 truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>

        {/* Main PDP Grid */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Gallery Column (5 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-inner">
              <Image
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                fill
                priority
                className="object-cover"
              />
              {product.discountPercentage && (
                <span className="absolute top-4 left-4 bg-sm-red text-white text-xs font-black px-3 py-1 rounded shadow-md uppercase tracking-wider">
                  {product.discountPercentage}% OFF
                </span>
              )}
            </div>

            {/* Thumbnails list */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 border-2 transition-all shrink-0 ${
                      idx === selectedImage ? "border-sm-blue ring-2 ring-sm-blue/20 scale-105" : "border-gray-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Column (7 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              {/* Brand Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-sm-blue uppercase tracking-widest bg-sm-sky px-3 py-1 rounded-full">
                  {product.brand}
                </span>
                <span className="text-xs font-mono text-gray-400">SKU: {product.sku}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-2 leading-snug">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-800">{product.rating}</span>
                <span className="text-gray-300">|</span>
                <span className="text-xs text-gray-500 font-medium">
                  {product.reviewCount} Verified Shopper Reviews
                </span>
              </div>

              {/* Price */}
              <div className="mt-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-black text-gray-900">
                  ₱{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through font-semibold">
                    ₱{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.discountPercentage && (
                  <span className="text-xs font-extrabold text-sm-red bg-red-50 border border-red-100 px-2.5 py-0.5 rounded-md">
                    Save ₱{(product.originalPrice! - product.price).toLocaleString()}
                  </span>
                )}
              </div>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-gray-600 mt-4 leading-relaxed">
                {product.description}
              </p>

              <hr className="my-6 border-gray-100" />

              {/* Color Selection */}
              {product.colors.length > 0 && (
                <div className="mb-5">
                  <label className="text-xs font-extrabold text-gray-900 uppercase tracking-wider block mb-2">
                    Color: <span className="text-sm-blue font-bold">{selectedColor}</span>
                  </label>
                  <div className="flex gap-2.5 flex-wrap">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                          selectedColor === c.name
                            ? "border-sm-blue bg-sm-sky text-sm-blue ring-2 ring-sm-blue/20"
                            : "border-gray-200 text-gray-700 hover:border-gray-400 bg-white"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-gray-300 shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes.length > 0 && (
                <div className="mb-5">
                  <label className="text-xs font-extrabold text-gray-900 uppercase tracking-wider block mb-2">
                    Select Size: <span className="text-sm-blue font-bold">{selectedSize}</span>
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          selectedSize === s
                            ? "border-sm-blue bg-sm-blue text-white shadow-md"
                            : "border-gray-200 text-gray-800 hover:border-gray-400 bg-white"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <label className="text-xs font-extrabold text-gray-900 uppercase tracking-wider block mb-2">
                  Quantity:
                </label>
                <div className="inline-flex items-center border border-gray-300 rounded-xl bg-white overflow-hidden shadow-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2.5 hover:bg-gray-100 text-gray-600"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-5 text-sm font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2.5 hover:bg-gray-100 text-gray-600"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`py-3.5 px-6 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                    added
                      ? "bg-emerald-600 text-white"
                      : "bg-sm-blue text-white hover:bg-sm-blue-dark hover:scale-[1.01]"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag
                    </>
                  )}
                </button>

                <button
                  onClick={handleBuyNow}
                  className="py-3.5 px-6 rounded-2xl font-extrabold text-xs sm:text-sm bg-sm-yellow text-gray-900 hover:bg-amber-400 shadow-md flex items-center justify-center gap-1.5 transition-all"
                >
                  Buy Now Immediately <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => toggleItem(product)}
                className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  inWishlist
                    ? "border-sm-red bg-red-50 text-sm-red"
                    : "border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Heart className={`w-4 h-4 ${inWishlist ? "fill-current text-sm-red" : ""}`} />
                {inWishlist ? "Saved in Wishlist" : "Add to Wishlist"}
              </button>
            </div>

            {/* Value Guarantees */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-100 text-[11px] text-gray-600 font-semibold text-center">
              <div className="p-2 bg-gray-50 rounded-xl flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-sm-blue" />
                <span>Nationwide Shipping</span>
              </div>
              <div className="p-2 bg-gray-50 rounded-xl flex flex-col items-center gap-1">
                <MapPin className="w-4 h-4 text-sm-blue" />
                <span>Store Pickup Available</span>
              </div>
              <div className="p-2 bg-gray-50 rounded-xl flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-sm-blue" />
                <span>100% Authentic SM Quality</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs & Accordion */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 lg:p-8 mb-12">
          <div className="flex border-b border-gray-200 gap-8 mb-6">
            <button
              onClick={() => setActiveTab("details")}
              className={`pb-3 text-sm font-extrabold tracking-wide uppercase border-b-2 transition-all ${
                activeTab === "details"
                  ? "border-sm-blue text-sm-blue"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              Product Specification &amp; Details
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-3 text-sm font-extrabold tracking-wide uppercase border-b-2 transition-all ${
                activeTab === "shipping"
                  ? "border-sm-blue text-sm-blue"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              Fulfillment &amp; Returns Policy
            </button>
          </div>

          {activeTab === "details" ? (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <p>{product.description}</p>
              {product.details && (
                <ul className="list-disc pl-5 space-y-1.5 font-medium text-gray-800">
                  {product.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
              <div className="p-4 bg-sm-sky/50 rounded-2xl border border-sm-blue/10">
                <h4 className="font-bold text-sm-blue text-sm mb-1">Standard Door-to-Door Delivery</h4>
                <p>Delivery within 2-4 business days for Metro Manila, 5-7 days for Provincial areas.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200">
                <h4 className="font-bold text-gray-900 text-sm mb-1">SM Store Click &amp; Collect Pickup</h4>
                <p>Pick up your order for FREE at your designated SM Store Customer Service Counter.</p>
              </div>
            </div>
          )}
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-extrabold text-gray-900">You May Also Like</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
