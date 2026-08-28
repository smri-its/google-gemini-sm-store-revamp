"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Snowflake, Sparkles, Gift, ArrowRight } from "lucide-react";

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      badge: "❄️ WHITE & BLUE CHRISTMAS",
      title: "WHITE & BLUE CHRISTMAS",
      subtitle: "Discover a sparkling winter wonderland of holiday deals, festive gifts, and early Christmas treats.",
      primaryCtaText: "SHOP CHRISTMAS",
      primaryCtaLink: "/products?sale=true",
      secondaryCtaText: "EXPLORE DEALS",
      secondaryCtaLink: "/products?dept=BerMonths",
      image: "/assets/images/hero-ber-months.svg",
    },
    {
      id: 2,
      badge: "🎁 FROSTED HOLIDAY FASHION",
      title: "FESTIVE WINTER STYLE",
      subtitle: "Step out in style this season with trendsetting apparel and winter fashion picks.",
      primaryCtaText: "SHOP FASHION",
      primaryCtaLink: "/products?department=fashion",
      secondaryCtaText: "EXPLORE DEALS",
      secondaryCtaLink: "/products?department=fashion&sale=true",
      image: "/assets/images/hero-fashion.svg",
    },
    {
      id: 3,
      badge: "✨ FROSTED HOME COMFORT",
      title: "SNOWY HOME BEDDING",
      subtitle: "Transform your home into a cozy White & Blue Christmas sanctuary for your loved ones.",
      primaryCtaText: "SHOP HOME",
      primaryCtaLink: "/products?department=home",
      secondaryCtaText: "EXPLORE DEALS",
      secondaryCtaLink: "/products?department=home&sale=true",
      image: "/assets/images/hero-home.svg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full overflow-hidden bg-sm-navy group">
      <div className="relative h-[360px] sm:h-[450px] md:h-[520px] w-full">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Local Image */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className="object-cover object-center brightness-[0.85]"
            />

            {/* Content Overlay - White & Blue Frost Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-sm-navy/95 via-sm-blue/80 to-transparent flex items-center">
              <div className="max-w-sm-container mx-auto px-6 w-full">
                <div className="max-w-xl space-y-3 sm:space-y-4 text-white">
                  <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider border border-white/40 shadow-xl">
                    <Snowflake className="w-3.5 h-3.5 text-sky-200 fill-sky-200" />
                    {slide.badge}
                  </div>

                  <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-tight text-white drop-shadow-lg">
                    {slide.title}
                  </h1>

                  <p className="text-sm sm:text-base text-sky-100 font-medium max-w-md drop-shadow">
                    {slide.subtitle}
                  </p>

                  {/* Dual CTA Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={slide.primaryCtaLink}
                      className="inline-flex items-center gap-2 bg-white text-sm-blue hover:bg-sky-50 font-black text-xs sm:text-sm px-6 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border border-sky-200"
                    >
                      <Gift className="w-4 h-4 text-sm-blue" />
                      {slide.primaryCtaText}
                    </Link>

                    <Link
                      href={slide.secondaryCtaLink}
                      className="inline-flex items-center gap-2 bg-sm-blue hover:bg-sm-blue-dark text-white font-black text-xs sm:text-sm px-6 py-3 rounded-full shadow-xl transition-all duration-300 hover:scale-105 border border-white/30"
                    >
                      {slide.secondaryCtaText} <ArrowRight className="w-4 h-4 text-sky-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slide Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-gray-900 hover:text-sm-blue flex items-center justify-center backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 shadow-lg"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-gray-900 hover:text-sm-blue flex items-center justify-center backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 shadow-lg"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? "w-8 bg-white" : "w-2.5 bg-white/40 hover:bg-white"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
