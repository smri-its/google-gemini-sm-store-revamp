import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product, CartItem } from "@/types";

interface CartStore {
  items: CartItem[];
  isCartDrawerOpen: boolean;
  addItem: (product: Product, size?: string, color?: string, quantity?: number) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  toggleCartDrawer: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getSavings: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isCartDrawerOpen: false,

      addItem: (product, size, color, quantity = 1) => {
        const selectedSize = size || product.sizes[0] || "Standard";
        const selectedColor = color || product.colors[0]?.name || "Standard";

        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.selectedSize === selectedSize &&
              item.selectedColor === selectedColor
          );

          if (existingIndex > -1) {
            const updated = [...state.items];
            updated[existingIndex].quantity += quantity;
            return { items: updated, isCartDrawerOpen: true };
          } else {
            return {
              items: [
                ...state.items,
                {
                  product,
                  selectedSize,
                  selectedColor,
                  quantity,
                },
              ],
              isCartDrawerOpen: true,
            };
          }
        });
      },

      removeItem: (productId, size, color) => {
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.product.id === productId &&
                item.selectedSize === size &&
                item.selectedColor === color
              )
          ),
        }));
      },

      updateQuantity: (productId, size, color, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, size, color);
          return;
        }

        set((state) => ({
          items: state.items.map((item) => {
            if (
              item.product.id === productId &&
              item.selectedSize === size &&
              item.selectedColor === color
            ) {
              return { ...item, quantity };
            }
            return item;
          }),
        }));
      },

      clearCart: () => set({ items: [] }),

      openCartDrawer: () => set({ isCartDrawerOpen: true }),
      closeCartDrawer: () => set({ isCartDrawerOpen: false }),
      toggleCartDrawer: () => set((state) => ({ isCartDrawerOpen: !state.isCartDrawerOpen })),

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
      },

      getSavings: () => {
        return get().items.reduce((sum, item) => {
          if (item.product.originalPrice) {
            return (
              sum +
              (item.product.originalPrice - item.product.price) * item.quantity
            );
          }
          return sum;
        }, 0);
      },
    }),
    {
      name: "smstore-cart-storage",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
