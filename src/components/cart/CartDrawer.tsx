"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";

export function CartDrawer() {
  const {
    items,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeItem,
    getSubtotal,
    getSavings,
    getTotalItems,
  } = useCartStore();

  if (!isCartDrawerOpen) return null;

  const subtotal = getSubtotal();
  const savings = getSavings();
  const totalItems = getTotalItems();
  const freeShippingThreshold = 2000;
  const progressToFreeShipping = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={closeCartDrawer}
      />

      {/* Slide-over panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 bg-sm-blue text-white flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-sm-yellow" />
            <span className="font-bold text-base">Shopping Cart</span>
            <span className="bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
              {totalItems} {totalItems === 1 ? "item" : "items"}
            </span>
          </div>
          <button
            onClick={closeCartDrawer}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-sm-sky/60 p-3 border-b border-sm-blue/10">
          <div className="flex justify-between text-xs font-semibold text-gray-800 mb-1.5">
            <span>
              {subtotal >= freeShippingThreshold ? (
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  You unlocked FREE Nationwide Delivery!
                </span>
              ) : (
                `Add ₱${(freeShippingThreshold - subtotal).toLocaleString()} more for FREE Delivery`
              )}
            </span>
            <span className="text-sm-blue">{Math.round(progressToFreeShipping)}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-sm-blue transition-all duration-300 rounded-full"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-sm-sky rounded-full flex items-center justify-center text-sm-blue">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-base font-bold text-gray-800">Your cart is empty</p>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Explore aweSM promos, fashion, home essentials, and beauty deals!
              </p>
              <button
                onClick={closeCartDrawer}
                className="bg-sm-blue text-white text-xs font-bold py-2.5 px-6 rounded-full hover:bg-sm-blue-dark transition-colors shadow"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                className="flex gap-3 p-3 bg-gray-50/80 rounded-xl border border-gray-100 relative group"
              >
                {/* Thumbnail */}
                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white border border-gray-200 shrink-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-xs font-bold text-sm-blue uppercase truncate">
                        {item.product.brand}
                      </p>
                      <button
                        onClick={() =>
                          removeItem(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="text-gray-400 hover:text-red-500 p-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-gray-900 truncate">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Size: {item.selectedSize} | Color: {item.selectedColor}
                    </p>
                  </div>

                  {/* Price & Quantity Adjuster */}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-extrabold text-gray-900">
                      ₱{(item.product.price * item.quantity).toLocaleString()}
                    </span>

                    <div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor,
                            item.quantity - 1
                          )
                        }
                        className="p-1 hover:bg-gray-100 text-gray-600"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-gray-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor,
                            item.quantity + 1
                          )
                        }
                        className="p-1 hover:bg-gray-100 text-gray-600"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout CTA */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-200 space-y-3 shadow-lg">
            {savings > 0 && (
              <div className="flex justify-between items-center text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                <span>Total Savings:</span>
                <span>-₱{savings.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between items-center text-sm font-semibold text-gray-700">
              <span>Subtotal</span>
              <span className="text-lg font-black text-gray-900">
                ₱{subtotal.toLocaleString()}
              </span>
            </div>

            <p className="text-[11px] text-gray-400">
              Taxes and shipping calculated at checkout.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href="/cart"
                onClick={closeCartDrawer}
                className="w-full py-3 border border-sm-blue text-sm-blue font-bold text-xs rounded-xl text-center hover:bg-sm-sky transition-colors"
              >
                View Full Cart
              </Link>

              <Link
                href="/checkout"
                onClick={closeCartDrawer}
                className="w-full py-3 bg-sm-blue text-white font-bold text-xs rounded-xl text-center hover:bg-sm-blue-dark transition-colors shadow-md flex items-center justify-center gap-1.5 group"
              >
                Checkout <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
