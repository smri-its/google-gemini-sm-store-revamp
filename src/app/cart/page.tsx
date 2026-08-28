"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    getSubtotal,
    getSavings,
    clearCart,
  } = useCartStore();

  const subtotal = getSubtotal();
  const savings = getSavings();
  const freeShippingThreshold = 2000;
  const shippingFee = subtotal >= freeShippingThreshold || items.length === 0 ? 0 : 150;
  const grandTotal = subtotal + shippingFee;

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-sm-container mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-sm-blue text-white flex items-center justify-center font-bold">
            <ShoppingBag className="w-5 h-5 text-sm-yellow" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              My Shopping Bag
            </h1>
            <p className="text-xs text-gray-500">
              Review your items and proceed to secure checkout
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-4 max-w-md mx-auto shadow-sm">
            <div className="w-20 h-20 mx-auto bg-sm-sky rounded-full flex items-center justify-center text-sm-blue">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-900">Your bag is currently empty</h2>
            <p className="text-xs text-gray-500">
              Discover aweSM promos across SM Fashion, Home, Beauty, and Kids.
            </p>
            <Link
              href="/products"
              className="inline-block bg-sm-blue text-white text-xs font-bold py-3 px-8 rounded-full hover:bg-sm-blue-dark transition-colors shadow-md"
            >
              Start Shopping Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Cart Items List (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm divide-y divide-gray-100">
                <div className="flex justify-between items-center pb-4">
                  <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                    Product Description
                  </span>
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-600 font-bold hover:underline"
                  >
                    Clear All Items
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                    className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-extrabold text-sm-blue uppercase tracking-wider block">
                          {item.product.brand}
                        </span>
                        <Link
                          href={`/products/${item.product.id}`}
                          className="text-sm font-bold text-gray-900 hover:text-sm-blue"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-gray-500 mt-1">
                          Size: <span className="font-semibold text-gray-800">{item.selectedSize}</span> | Color:{" "}
                          <span className="font-semibold text-gray-800">{item.selectedColor}</span>
                        </p>
                        <p className="text-xs font-bold text-gray-900 mt-1 sm:hidden">
                          ₱{(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Quantity & Actions */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                      <div className="flex items-center border border-gray-300 rounded-xl bg-white overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity - 1
                            )
                          }
                          className="p-1.5 hover:bg-gray-100 text-gray-600"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-extrabold text-gray-900">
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
                          className="p-1.5 hover:bg-gray-100 text-gray-600"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="hidden sm:block text-sm font-black text-gray-900 min-w-[90px] text-right">
                        ₱{(item.product.price * item.quantity).toLocaleString()}
                      </span>

                      <button
                        onClick={() =>
                          removeItem(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                        className="text-gray-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary Column (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
                <h3 className="text-base font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
                  Order Summary
                </h3>

                <div className="space-y-2 text-xs font-semibold text-gray-600">
                  <div className="flex justify-between">
                    <span>Bag Subtotal</span>
                    <span className="text-gray-900 font-bold">₱{subtotal.toLocaleString()}</span>
                  </div>

                  {savings > 0 && (
                    <div className="flex justify-between text-emerald-700 bg-emerald-50 p-2 rounded-lg">
                      <span>Total Savings</span>
                      <span className="font-bold">-₱{savings.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span className="text-gray-900 font-bold">
                      {shippingFee === 0 ? (
                        <span className="text-emerald-700 font-extrabold">FREE</span>
                      ) : (
                        `₱${shippingFee}`
                      )}
                    </span>
                  </div>
                </div>

                <hr className="border-gray-100" />

                <div className="flex justify-between items-center text-sm font-bold text-gray-900">
                  <span>Grand Total</span>
                  <span className="text-xl font-black text-sm-blue">
                    ₱{grandTotal.toLocaleString()}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full py-4 bg-sm-blue text-white font-extrabold text-xs rounded-2xl text-center hover:bg-sm-blue-dark transition-all shadow-lg flex items-center justify-center gap-2 group"
                >
                  Proceed to Secure Checkout <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="p-3 bg-sm-sky/50 rounded-xl border border-sm-blue/10 flex items-center gap-2 text-[11px] text-gray-600 font-medium">
                  <ShieldCheck className="w-4 h-4 text-sm-blue shrink-0" />
                  <span>Guaranteed Safe &amp; Encrypted Transactions</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
