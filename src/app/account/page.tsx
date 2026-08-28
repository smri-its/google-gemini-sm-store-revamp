"use client";

import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";
import { User, Package, Heart, Check, MapPin, Phone, Mail, LogOut } from "lucide-react";

export default function AccountPage() {
  const { user, orders, isLoggedIn, logout } = useAuthStore();

  if (!isLoggedIn || !user) {
    return (
      <div className="bg-gray-50 min-h-screen py-12 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-gray-200 shadow-xl space-y-4">
          <User className="w-12 h-12 text-sm-blue mx-auto" />
          <h2 className="text-xl font-extrabold text-gray-900">Please Sign In</h2>
          <p className="text-xs text-gray-500">
            Sign in to view your orders, address book, and SMAC details.
          </p>
          <Link
            href="/login"
            className="inline-block bg-sm-blue text-white text-xs font-bold py-3 px-8 rounded-full hover:bg-sm-blue-dark"
          >
            Sign In / Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white font-black text-2xl border border-white/30">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-black">{user.name}</h1>
              <p className="text-xs text-blue-200">{user.email}</p>
              {user.smacNumber && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-sm-yellow text-gray-900 px-2.5 py-0.5 rounded-full mt-1">
                  <Check className="w-3 h-3" /> SM Advantage Card: {user.smacNumber}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Recent Orders (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-black text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-3">
                <Package className="w-5 h-5 text-sm-blue" />
                My Order History ({orders.length})
              </h2>

              {orders.length === 0 ? (
                <p className="text-xs text-gray-500 py-4">No order history found.</p>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs space-y-2"
                    >
                      <div className="flex justify-between items-center font-bold text-gray-900">
                        <span>{ord.id}</span>
                        <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-gray-500">Placed on: {ord.date}</p>
                      <div className="flex justify-between items-center border-t border-gray-200 pt-2 font-black text-gray-900">
                        <span>Total Paid: ₱{ord.total.toLocaleString()}</span>
                        <span className="text-sm-blue font-medium">Tracking: {ord.trackingNumber}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Account Details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
              <h2 className="text-base font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-3">
                Account Information
              </h2>

              <div className="space-y-3 text-xs text-gray-700 font-medium">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{user.phone}</span>
                </div>
                {user.savedAddress && (
                  <div className="flex items-start gap-2 pt-2 border-t border-gray-100">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span>
                      {user.savedAddress.street}, {user.savedAddress.city},{" "}
                      {user.savedAddress.province} {user.savedAddress.postalCode}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <Link
                  href="/account/wishlist"
                  className="w-full py-2.5 bg-sm-sky text-sm-blue font-bold text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-sm-blue hover:text-white transition-colors"
                >
                  <Heart className="w-4 h-4" /> View My Wishlist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
