import Link from "next/link";
import { Sparkles, MapPin, PhoneCall, Snowflake } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white text-xs py-2 px-4 shadow-sm border-b border-sky-400/20">
      <div className="max-w-sm-container mx-auto flex items-center justify-between">
        {/* Left Announcement */}
        <div className="flex items-center gap-2 font-bold tracking-wide">
          <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase border border-white/30">
            <Snowflake className="w-3 h-3 text-sky-200 animate-spin-slow" /> WHITE &amp; BLUE CHRISTMAS
          </span>
          <span className="hidden sm:inline text-sky-100">
            ❄️ Experience a White &amp; Blue Christmas at SM Store! Early Deals &amp; AI Gift Agent active.
          </span>
        </div>

        {/* Right Quick Links */}
        <div className="flex items-center gap-4 text-[11px] font-semibold">
          <Link
            href="/personal-shopper"
            className="hover:text-sky-200 transition-colors flex items-center gap-1"
          >
            <PhoneCall className="w-3.5 h-3.5 text-sky-300" />
            <span>Personal Shopper</span>
          </Link>

          <span className="text-white/30">|</span>

          <Link
            href="/store-locator"
            className="hover:text-sky-200 transition-colors flex items-center gap-1"
          >
            <MapPin className="w-3.5 h-3.5 text-sky-300" />
            <span>Store Locator</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
