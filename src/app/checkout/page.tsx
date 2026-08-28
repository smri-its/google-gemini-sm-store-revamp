"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";
import { useAuthStore } from "@/store/useAuthStore";
import { MOCK_STORES } from "@/data/mockProducts";
import { Order } from "@/types";
import {
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Truck,
  CreditCard,
  QrCode,
  Banknote,
  ArrowRight,
  ShoppingBag
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { user, addOrder } = useAuthStore();

  const subtotal = getSubtotal();
  const shippingFee = subtotal >= 2000 || items.length === 0 ? 0 : 150;
  const grandTotal = subtotal + shippingFee;

  // Form State
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [selectedStore, setSelectedStore] = useState(MOCK_STORES[0].id);
  const [paymentMethod, setPaymentMethod] = useState<string>("GCash / e-Wallet");

  // Shipping Form
  const [fullName, setFullName] = useState(user?.name || "Maria Santos");
  const [email, setEmail] = useState(user?.email || "maria.santos@example.com");
  const [phone, setPhone] = useState(user?.phone || "+63 917 123 4567");
  const [address, setAddress] = useState(user?.savedAddress?.street || "Unit 1204, Tower 1, Residence Condominium");
  const [city, setCity] = useState(user?.savedAddress?.city || "Mandaluyong City");
  const [province, setProvince] = useState(user?.savedAddress?.province || "Metro Manila");
  const [postalCode, setPostalCode] = useState(user?.savedAddress?.postalCode || "1550");

  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const orderId = `SM-ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      id: orderId,
      date: new Date().toISOString().split("T")[0],
      items: [...items],
      subtotal,
      shippingFee,
      discount: 0,
      total: grandTotal,
      status: "Processing",
      shippingAddress: {
        fullName,
        email,
        phone,
        address,
        city,
        province,
        postalCode,
      },
      paymentMethod,
      trackingNumber: `TRK-${Date.now()}`,
    };

    addOrder(newOrder);
    setConfirmedOrder(newOrder);
    clearCart();
  };

  if (confirmedOrder) {
    return (
      <div className="bg-gray-50 min-h-screen py-12 px-4">
        <div className="max-w-lg mx-auto bg-white rounded-3xl border border-gray-200 shadow-2xl p-8 text-center space-y-6 animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold text-sm-blue uppercase tracking-widest bg-sm-sky px-3 py-1 rounded-full">
              Order Confirmed
            </span>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-2">
              Thank You For Your Order!
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Order ID: <strong className="text-gray-900">{confirmedOrder.id}</strong>
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-left text-xs space-y-2">
            <div className="flex justify-between font-bold text-gray-900">
              <span>Fulfillment Mode:</span>
              <span className="capitalize text-sm-blue">{fulfillment}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Recipient:</span>
              <span className="font-semibold text-gray-900">{confirmedOrder.shippingAddress.fullName}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Payment Method:</span>
              <span className="font-semibold text-gray-900">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between text-gray-600 border-t border-gray-200 pt-2 font-black text-sm text-gray-900">
              <span>Total Paid:</span>
              <span className="text-sm-blue">₱{confirmedOrder.total.toLocaleString()}</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/account"
              className="w-full py-3.5 bg-sm-blue text-white font-extrabold text-xs rounded-xl hover:bg-sm-blue-dark transition-colors shadow-md"
            >
              View Order in Profile
            </Link>
            <Link
              href="/"
              className="w-full py-3 border border-gray-200 text-gray-700 font-bold text-xs rounded-xl hover:bg-gray-50 transition-colors"
            >
              Return to SM Store Homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
          <div className="flex items-center gap-2">
            <div className="bg-sm-blue text-white font-black italic text-2xl px-2 py-0.5 rounded">
              SM
            </div>
            <span className="font-black text-xl text-gray-900 uppercase tracking-tight">
              Checkout
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>256-Bit SSL Encrypted Checkout</span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-4 max-w-md mx-auto shadow-sm">
            <ShoppingBag className="w-12 h-12 text-gray-400 mx-auto" />
            <h2 className="text-lg font-bold text-gray-900">Your shopping bag is empty</h2>
            <Link
              href="/products"
              className="inline-block bg-sm-blue text-white text-xs font-bold py-2.5 px-6 rounded-full hover:bg-sm-blue-dark"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Steps (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              {/* 1. Fulfillment Mode */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
                <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sm-blue text-white text-xs flex items-center justify-center font-black">
                    1
                  </span>
                  Choose Fulfillment Option
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFulfillment("delivery")}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      fulfillment === "delivery"
                        ? "border-sm-blue bg-sm-sky/60 ring-2 ring-sm-blue/20"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <Truck className="w-6 h-6 text-sm-blue shrink-0" />
                    <div>
                      <p className="text-xs font-extrabold text-gray-900">Door-to-Door Delivery</p>
                      <p className="text-[11px] text-gray-500">Delivered directly to your home</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillment("pickup")}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      fulfillment === "pickup"
                        ? "border-sm-blue bg-sm-sky/60 ring-2 ring-sm-blue/20"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <MapPin className="w-6 h-6 text-sm-blue shrink-0" />
                    <div>
                      <p className="text-xs font-extrabold text-gray-900">SM Store Pickup</p>
                      <p className="text-[11px] text-gray-500">Pick up at store counter for FREE</p>
                    </div>
                  </button>
                </div>

                {fulfillment === "pickup" && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <label className="text-xs font-bold text-gray-800 block">Select SM Branch:</label>
                    <select
                      value={selectedStore}
                      onChange={(e) => setSelectedStore(e.target.value)}
                      className="w-full p-2.5 text-xs font-semibold bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    >
                      {MOCK_STORES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.region})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* 2. Contact & Address */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
                <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sm-blue text-white text-xs flex items-center justify-center font-black">
                    2
                  </span>
                  Shipping &amp; Recipient Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Mobile Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Province / Region</label>
                    <input
                      type="text"
                      required
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-gray-700 block mb-1">Street Address &amp; Unit</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">City / Municipality</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">Postal Code</label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full p-3 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
                <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sm-blue text-white text-xs flex items-center justify-center font-black">
                    3
                  </span>
                  Select Payment Method
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { name: "GCash / e-Wallet", icon: QrCode },
                    { name: "Credit / Debit Card", icon: CreditCard },
                    { name: "Cash on Delivery", icon: Banknote },
                  ].map((m) => {
                    const IconComp = m.icon;
                    return (
                      <button
                        key={m.name}
                        type="button"
                        onClick={() => setPaymentMethod(m.name)}
                        className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                          paymentMethod === m.name
                            ? "border-sm-blue bg-sm-sky/60 text-sm-blue font-bold ring-2 ring-sm-blue/20"
                            : "border-gray-200 text-gray-700 hover:border-gray-300"
                        }`}
                      >
                        <IconComp className="w-6 h-6" />
                        <span className="text-xs">{m.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar Summary (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4 sticky top-24">
                <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
                  Order Items ({items.length})
                </h3>

                <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                      className="flex items-center gap-3"
                    >
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 border shrink-0">
                        <Image src={item.product.images[0]} alt="" fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0 text-xs">
                        <p className="font-semibold text-gray-900 truncate">{item.product.name}</p>
                        <p className="text-gray-400 text-[10px]">
                          Qty: {item.quantity} | {item.selectedSize}
                        </p>
                      </div>
                      <span className="font-bold text-xs text-gray-900">
                        ₱{(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <hr className="border-gray-100" />

                <div className="space-y-2 text-xs font-semibold text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-gray-900 font-bold">₱{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Fee</span>
                    <span className="text-gray-900 font-bold">
                      {shippingFee === 0 ? "FREE" : `₱${shippingFee}`}
                    </span>
                  </div>
                </div>

                <hr className="border-gray-100" />

                <div className="flex justify-between items-center text-sm font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span className="text-2xl font-black text-sm-blue">
                    ₱{grandTotal.toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-sm-blue text-white font-extrabold text-xs rounded-2xl hover:bg-sm-blue-dark transition-all shadow-xl flex items-center justify-center gap-2 group"
                >
                  Place Order Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
