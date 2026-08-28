"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [email, setEmail] = useState("maria.santos@example.com");
  const [password, setPassword] = useState("password123");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email, "Maria Santos");
      router.push("/account");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-200 shadow-xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-block bg-sm-blue text-white font-black italic text-3xl px-3 py-1 rounded-md mb-2">
            SM
          </div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Sign In to SM Store</h1>
          <p className="text-xs text-gray-500">Enjoy personalized offers, order tracking, and SMAC rewards</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 block mb-1">Password</label>
            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-sm-blue"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-sm-blue text-white font-extrabold text-xs rounded-xl hover:bg-sm-blue-dark transition-colors shadow-lg flex items-center justify-center gap-2 group"
          >
            Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
          Don&apos;t have an account yet?{" "}
          <Link href="/register" className="text-sm-blue font-bold hover:underline">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
}
