import Link from "next/link";
import { Facebook, Instagram, Music } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-sm font-sans pt-12 pb-6">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Main 4-Column Link Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 text-center">
          {/* Column 1: CORPORATE */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm-blue uppercase tracking-wider text-base">
              CORPORATE
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about-us" className="text-sm-blue hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/csr" className="text-sm-blue hover:underline">
                  SM Store Shop &amp; Share
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-sm-blue hover:underline">
                  Press Releases
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-sm-blue hover:underline">
                  Help &amp; Support
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-sm-blue hover:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm-blue hover:underline">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: POLICY */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm-blue uppercase tracking-wider text-base">
              POLICY
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help/privacy-policy" className="text-sm-blue hover:underline">
                  Privacy &amp; Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/help/terms-conditions" className="text-sm-blue hover:underline">
                  Website Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/help/returns-policy" className="text-sm-blue hover:underline">
                  Returns Policy
                </Link>
              </li>
              <li>
                <Link href="/personal-shopper/terms" className="text-sm-blue hover:underline">
                  Personal Shopper Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: SM STORE */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm-blue uppercase tracking-wider text-base">
              SM STORE
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products?sale=true" className="text-sm-blue hover:underline">
                  Promos
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm-blue hover:underline">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/gifts/registry" className="text-sm-blue hover:underline">
                  Gift Registry
                </Link>
              </li>
              <li>
                <Link href="/gifts/cards" className="text-sm-blue hover:underline">
                  Gift Cards
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: SOCIAL */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm-blue uppercase tracking-wider text-base">
              SOCIAL
            </h3>
            <div className="flex items-center justify-center gap-4 pt-1">
              <a
                href="https://www.facebook.com/TheSMStore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sm-sky flex items-center justify-center text-sm-blue hover:bg-sm-blue hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/smstore/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sm-sky flex items-center justify-center text-sm-blue hover:bg-sm-blue hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@smstore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sm-sky flex items-center justify-center text-sm-blue hover:bg-sm-blue hover:text-white transition-colors"
                aria-label="TikTok"
              >
                <Music className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="border-t border-gray-100 pt-6 text-center text-xs text-gray-500 font-medium">
          <p>Copyright &copy; 2026 SM Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
