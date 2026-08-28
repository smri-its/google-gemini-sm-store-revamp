"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/data/mockProducts";
import { ProductCard } from "@/components/product/ProductCard";
import { Product } from "@/types";
import { SlidersHorizontal, ChevronRight, X, Star, RotateCcw } from "lucide-react";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialDepartment = searchParams.get("department") || searchParams.get("dept") || "";
  const initialCategory = searchParams.get("category") || "";
  const initialSale = searchParams.get("sale") === "true";

  // Filter States
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>(
    initialDepartment ? [initialDepartment] : []
  );
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [priceMax, setPriceMax] = useState<number>(5000);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [onlySale, setOnlySale] = useState<boolean>(initialSale);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Department choices
  const departmentsList = [
    { name: "Fashion", slug: "fashion" },
    { name: "Kids & Baby", slug: "kids" },
    { name: "Home", slug: "home" },
    { name: "Beauty", slug: "beauty" },
    { name: "Tech", slug: "tech" },
  ];

  // Brand list extracted from products
  const brandsList = Array.from(new Set(MOCK_PRODUCTS.map((p) => p.brand)));

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      // Department filter
      if (selectedDepartments.length > 0) {
        const matchesDept = selectedDepartments.some(
          (d) =>
            product.department.toLowerCase().includes(d.toLowerCase()) ||
            d.toLowerCase().includes(product.department.toLowerCase())
        );
        if (!matchesDept) return false;
      }

      // Category filter
      if (selectedCategories.length > 0) {
        const matchesCat = selectedCategories.some(
          (c) =>
            product.category.toLowerCase().includes(c.toLowerCase()) ||
            (product.subcategory && product.subcategory.toLowerCase().includes(c.toLowerCase()))
        );
        if (!matchesCat) return false;
      }

      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }

      // Price filter
      if (product.price > priceMax) return false;

      // Rating filter
      if (product.rating < minRating) return false;

      // In Stock filter
      if (inStockOnly && !product.inStock) return false;

      // Sale filter
      if (onlySale && !product.discountPercentage && !product.isOnSale) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedDepartments, selectedCategories, selectedBrands, priceMax, minRating, inStockOnly, onlySale, sortBy]);

  const resetAllFilters = () => {
    setSelectedDepartments([]);
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceMax(5000);
    setMinRating(0);
    setInStockOnly(false);
    setOnlySale(false);
  };

  const toggleDept = (slug: string) => {
    setSelectedDepartments((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-sm-container mx-auto px-4">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-sm-blue">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-gray-400" />
          <span className="font-semibold text-gray-800">
            {initialDepartment ? initialDepartment.toUpperCase() : "Catalog"}
          </span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight capitalize">
              {initialDepartment ? `${initialDepartment} Department` : initialSale ? "Promos & Sale Items" : "All Products"}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Showing <strong className="text-gray-900">{filteredProducts.length}</strong> items
            </p>
          </div>

          {/* Top Sort Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 bg-white border border-gray-200 px-3.5 py-2 rounded-lg text-xs font-semibold text-gray-700 shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4 text-sm-blue" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 text-xs bg-white border border-gray-200 rounded-lg px-3 py-1.5 shadow-sm">
              <span className="text-gray-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="font-bold text-gray-800 focus:outline-none bg-transparent cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {(selectedDepartments.length > 0 ||
          selectedBrands.length > 0 ||
          onlySale ||
          inStockOnly ||
          minRating > 0) && (
          <div className="flex flex-wrap items-center gap-2 mb-6 bg-white p-3 rounded-xl border border-gray-200 shadow-sm text-xs">
            <span className="font-bold text-gray-500">Active Filters:</span>
            {selectedDepartments.map((dept) => (
              <span
                key={dept}
                className="bg-sm-sky text-sm-blue font-bold px-2.5 py-1 rounded-full flex items-center gap-1"
              >
                Dept: {dept}
                <X className="w-3 h-3 cursor-pointer" onClick={() => toggleDept(dept)} />
              </span>
            ))}
            {selectedBrands.map((brand) => (
              <span
                key={brand}
                className="bg-sm-sky text-sm-blue font-bold px-2.5 py-1 rounded-full flex items-center gap-1"
              >
                {brand}
                <X className="w-3 h-3 cursor-pointer" onClick={() => toggleBrand(brand)} />
              </span>
            ))}
            {onlySale && (
              <span className="bg-sm-red text-white font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                On Sale
                <X className="w-3 h-3 cursor-pointer" onClick={() => setOnlySale(false)} />
              </span>
            )}
            <button
              onClick={resetAllFilters}
              className="text-xs text-red-600 font-bold hover:underline ml-auto flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Clear All
            </button>
          </div>
        )}

        {/* Main Grid + Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter Panel */}
          <aside
            className={`fixed inset-0 z-50 bg-white p-6 overflow-y-auto lg:static lg:z-0 lg:block lg:p-0 lg:bg-transparent ${
              isMobileFilterOpen ? "block" : "hidden"
            }`}
          >
            <div className="lg:hidden flex justify-between items-center pb-4 mb-4 border-b border-gray-200">
              <h3 className="font-extrabold text-base text-gray-900">Filter Products</h3>
              <button onClick={() => setIsMobileFilterOpen(false)} className="p-1">
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-6">
              {/* Department Filter */}
              <div>
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 mb-3">
                  Department
                </h4>
                <div className="space-y-2">
                  {departmentsList.map((dept) => (
                    <label
                      key={dept.slug}
                      className="flex items-center gap-2.5 text-xs font-semibold text-gray-700 cursor-pointer hover:text-sm-blue"
                    >
                      <input
                        type="checkbox"
                        checked={selectedDepartments.includes(dept.slug)}
                        onChange={() => toggleDept(dept.slug)}
                        className="rounded border-gray-300 text-sm-blue focus:ring-sm-blue w-4 h-4"
                      />
                      <span>{dept.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 mb-3">
                  Max Price: ₱{priceMax.toLocaleString()}
                </h4>
                <input
                  type="range"
                  min="300"
                  max="5000"
                  step="100"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-sm-blue cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-gray-400 font-bold mt-1">
                  <span>₱300</span>
                  <span>₱5,000+</span>
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 mb-3">
                  Brands
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {brandsList.map((brand) => (
                    <label
                      key={brand}
                      className="flex items-center gap-2.5 text-xs font-semibold text-gray-700 cursor-pointer hover:text-sm-blue"
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="rounded border-gray-300 text-sm-blue focus:ring-sm-blue w-4 h-4"
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 mb-3">
                  Minimum Rating
                </h4>
                <div className="space-y-2">
                  {[4, 3, 2].map((stars) => (
                    <button
                      key={stars}
                      onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        minRating === stars
                          ? "bg-sm-sky border-sm-blue text-sm-blue font-bold"
                          : "border-gray-200 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span>{stars} Stars &amp; Above</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3 pt-2 border-t border-gray-100">
                <label className="flex items-center justify-between text-xs font-bold text-gray-800 cursor-pointer">
                  <span>Only On Sale</span>
                  <input
                    type="checkbox"
                    checked={onlySale}
                    onChange={(e) => setOnlySale(e.target.checked)}
                    className="rounded border-gray-300 text-sm-blue focus:ring-sm-blue w-4 h-4"
                  />
                </label>

                <label className="flex items-center justify-between text-xs font-bold text-gray-800 cursor-pointer">
                  <span>In Stock Only</span>
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="rounded border-gray-300 text-sm-blue focus:ring-sm-blue w-4 h-4"
                  />
                </label>
              </div>

              <button
                onClick={resetAllFilters}
                className="w-full py-2 bg-gray-100 text-gray-700 font-bold text-xs rounded-xl hover:bg-gray-200 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-sm-sky rounded-full flex items-center justify-center text-sm-blue">
                  <SlidersHorizontal className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-extrabold text-gray-900">No matching products</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Try adjusting your filter choices or resetting all filters to see our full catalog.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="bg-sm-blue text-white text-xs font-bold py-2.5 px-6 rounded-full hover:bg-sm-blue-dark transition-colors shadow-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm font-semibold">Loading SM Store Catalog...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
