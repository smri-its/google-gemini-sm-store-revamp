"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Snowflake, Sparkles, ArrowRight, Gift } from "lucide-react";

export function ChristmasCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      let targetYear = now.getFullYear();
      let christmasDate = new Date(`December 25, ${targetYear} 00:00:00`);

      if (now > christmasDate) {
        christmasDate = new Date(`December 25, ${targetYear + 1} 00:00:00`);
      }

      const diff = christmasDate.getTime() - now.getTime();

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-6">
      <div className="max-w-sm-container mx-auto px-4">
        <div className="relative rounded-3xl bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-sky-300/30">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Header */}
            <div className="space-y-1.5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-sky-200 border border-white/20">
                <Snowflake className="w-3.5 h-3.5 text-sky-300 animate-spin-slow" />
                COUNTDOWN TO CHRISTMAS
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Christmas is Coming!
              </h2>
              <p className="text-xs sm:text-sm text-sky-100 max-w-md font-medium">
                Get your holiday shopping done early with exclusive SM Store deals.
              </p>
            </div>

            {/* Countdown Blocks */}
            <div className="flex items-center gap-2 sm:gap-4 text-center">
              {[
                { label: "DAYS", val: timeLeft.days },
                { label: "HOURS", val: timeLeft.hours },
                { label: "MINS", val: timeLeft.minutes },
                { label: "SECS", val: timeLeft.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3 sm:p-4 min-w-[68px] sm:min-w-[80px] shadow-lg"
                >
                  <span className="text-2xl sm:text-3xl font-black text-white tracking-tight block">
                    {String(item.val).padStart(2, "0")}
                  </span>
                  <span className="text-[9px] font-extrabold text-sky-200 uppercase tracking-widest mt-0.5 block">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Right CTA */}
            <Link
              href="/products?sale=true"
              className="py-3 px-6 bg-white hover:bg-sky-50 text-sm-blue font-black text-xs rounded-full shadow-lg transition-all hover:scale-105 shrink-0 flex items-center gap-1.5 border border-sky-200"
            >
              <Gift className="w-4 h-4 text-sm-blue" /> Shop Early Deals <ArrowRight className="w-4 h-4 text-sm-blue" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
