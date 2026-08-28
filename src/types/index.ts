export interface Product {
  id: string;
  sku?: string;
  name: string;
  brand: string;
  department: "Fashion" | "Kids" | "Home" | "Beauty" | "Tech" | "Personal Shopper";
  category: string;
  subcategory?: string;
  description: string;
  details?: string[];
  price: number;
  originalPrice: number | null;
  discountPercentage: number | null;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isOnSale?: boolean;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  department: string;
  image?: string;
  itemCount?: number;
  subcategories?: { name: string; slug: string }[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface StoreLocation {
  id: string;
  name: string;
  region: string;
  address: string;
  hours: string;
  phone: string;
  mapUrl?: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
  };
  paymentMethod: string;
  trackingNumber: string;
}

export interface FilterState {
  category: string[];
  department: string[];
  priceRange: [number, number];
  brands: string[];
  minRating: number;
  inStockOnly: boolean;
  sortBy: "featured" | "price-asc" | "price-desc" | "rating" | "newest";
}
