"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X, TrendingUp } from "lucide-react";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { Product } from "@/types";

export function SearchBar({ isMobile = false }: { isMobile?: boolean }) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<Product[]>([]);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const popularSearches = [
    "Linen Dress",
    "Cotton Tee",
    "Microfiber Sheets",
    "Wireless Headphones",
    "Sunscreen SPF 50",
    "Baby Onesies"
  ];

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = MOCK_PRODUCTS.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.brand.toLowerCase().includes(query.toLowerCase()) ||
        product.department.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setResults(filtered);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSelectQuery = (term: string) => {
    setQuery(term);
    setIsOpen(false);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <form onSubmit={handleSearchSubmit} className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (query.trim().length > 1 || popularSearches.length > 0) setIsOpen(true);
          }}
          placeholder="Search for products, brands, or categories..."
          className="w-full h-10 pl-4 pr-10 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-sm-blue focus:ring-1 focus:ring-sm-blue transition-all bg-gray-50/50 text-gray-900 placeholder-gray-400"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            className="absolute right-9 p-1 text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}
        <button
          type="submit"
          className="absolute right-1 w-8 h-8 flex items-center justify-center text-gray-500 hover:text-sm-blue transition-colors rounded-full"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>
      </form>

      {/* Autocomplete Dropdown Popup */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-50 overflow-hidden text-left max-h-[80vh] overflow-y-auto">
          {results.length > 0 ? (
            <div>
              <div className="px-4 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Product Matches
              </div>
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-sm-sky/50 transition-colors group"
                >
                  <div className="relative w-12 h-12 flex-shrink-0 rounded-md overflow-hidden bg-gray-100 border border-gray-200">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-xs text-sm-blue font-semibold uppercase tracking-wider truncate">
                      {product.brand}
                    </p>
                    <p className="text-sm font-medium text-gray-800 truncate group-hover:text-sm-blue transition-colors">
                      {product.name}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-bold text-gray-900">
                        ₱{product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          ₱{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
              <div className="border-t border-gray-100 mt-2 pt-2 px-4 text-center">
                <button
                  onClick={handleSearchSubmit}
                  className="text-xs font-medium text-sm-blue hover:underline"
                >
                  View all results for &quot;{query}&quot; &rarr;
                </button>
              </div>
            </div>
          ) : query.trim().length > 1 ? (
            <div className="px-4 py-6 text-center text-sm text-gray-500">
              No products found for &quot;{query}&quot;
            </div>
          ) : (
            <div className="px-4 py-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                <TrendingUp className="w-3.5 h-3.5 text-sm-blue" />
                Popular Searches
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => handleSelectQuery(term)}
                    className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-sm-blue hover:text-white text-gray-700 rounded-full transition-all"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
