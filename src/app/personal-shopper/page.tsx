import Link from "next/link";
import { MessageSquare, Sparkles, ShoppingBag, Bot } from "lucide-react";

export default function PersonalShopperPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Hero Card */}
        <div className="bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden mb-12 border border-sky-300/30">
          <div className="max-w-2xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider text-holiday-gold border border-white/20">
              <Bot className="w-4 h-4 text-holiday-gold" /> AI &amp; Human Personal Shopper Service
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              SM Store Personal Shopper
            </h1>
            <p className="text-sm sm:text-base text-sky-100 font-medium leading-relaxed">
              Experience hassle-free shopping with instant recommendations! Ask our AI Personal Shopper chatbot in the bottom right corner, or connect via Viber for custom order requests.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://viber.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-holiday-gold hover:bg-amber-400 text-gray-900 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat via Viber</span>
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border-2 border-white/80 hover:border-white text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full hover:bg-white/10 transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-sky-200" />
                <span>Browse Full Catalog</span>
              </Link>
            </div>
          </div>
        </div>

        {/* How It Works Steps */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm mb-12">
          <h2 className="text-2xl font-black text-gray-900 text-center mb-8">
            How SM Personal Shopper Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-sm-blue text-white font-black text-lg rounded-2xl flex items-center justify-center mx-auto shadow-md">
                1
              </div>
              <h3 className="font-extrabold text-base text-gray-900">Ask What You Need</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Chat with our AI Personal Shopper widget or Viber agent to share your shopping list, budget, or preferred brands.
              </p>
            </div>

            <div className="text-center space-y-3 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-sm-blue text-white font-black text-lg rounded-2xl flex items-center justify-center mx-auto shadow-md">
                2
              </div>
              <h3 className="font-extrabold text-base text-gray-900">Instant Recommendations</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Receive instant product suggestions with real-time stock and prices directly inside the chat window.
              </p>
            </div>

            <div className="text-center space-y-3 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-sm-blue text-white font-black text-lg rounded-2xl flex items-center justify-center mx-auto shadow-md">
                3
              </div>
              <h3 className="font-extrabold text-base text-gray-900">1-Click Add to Bag</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Click "Add to Bag" right inside the chatbot conversation and proceed to checkout seamlessly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
