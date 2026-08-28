import Link from "next/link";
import { ShoppingBag, MapPin, Sparkles } from "lucide-react";

export function ValueProps() {
  return (
    <section className="bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white py-12 px-4 shadow-inner">
      <div className="max-w-sm-container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Messaging */}
        <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-sm-yellow">
            <Sparkles className="w-3.5 h-3.5" /> Convenience Redefined
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            We&apos;ve Got It All For You!
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Shop your favorites and everyday must-haves from an SM Store branch near you or enjoy dedicated assistance through our Personal Shopper service.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <Link
              href="/personal-shopper"
              className="flex items-center gap-2 bg-white text-sm-blue hover:bg-sm-yellow hover:text-gray-900 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full shadow-lg transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Personal Shopper</span>
            </Link>

            <Link
              href="/store-locator"
              className="flex items-center gap-2 border-2 border-white/80 hover:border-white text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full hover:bg-white/10 transition-all"
            >
              <MapPin className="w-4 h-4 text-sm-yellow" />
              <span>Store Locations</span>
            </Link>
          </div>
        </div>

        {/* Right Logo Highlight */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 text-center max-w-sm w-full space-y-3 shadow-2xl">
            <div className="inline-block bg-white text-sm-blue font-black italic text-5xl px-5 py-2 rounded-2xl shadow-xl">
              SM
            </div>
            <p className="text-lg font-black uppercase tracking-wider text-white">
              SM STORE
            </p>
            <p className="text-xs text-blue-200">
              Serving generations of Filipino shoppers with quality products and aweSM service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
