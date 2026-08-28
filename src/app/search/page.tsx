"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { ProductCard } from "@/components/product/ProductCard";
import { Search } from "lucide-react";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = MOCK_PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.brand.toLowerCase().includes(query.toLowerCase()) ||
    product.department.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-sm-container mx-auto px-4">
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sm-blue uppercase tracking-wider bg-sm-sky px-3 py-1 rounded-full mb-2">
            <Search className="w-3.5 h-3.5" /> Search Results
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Results for &quot;{query}&quot;
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Found <strong className="text-gray-900">{results.length}</strong> matching products
          </p>
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-4 max-w-md mx-auto shadow-sm">
            <Search className="w-12 h-12 text-gray-400 mx-auto" />
            <h2 className="text-lg font-bold text-gray-900">No products found</h2>
            <p className="text-xs text-gray-500">
              Try searching for general terms like &quot;Dress&quot;, &quot;Tee&quot;, &quot;Bedding&quot;, or &quot;Sunscreen&quot;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-semibold">Searching SM Store...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
