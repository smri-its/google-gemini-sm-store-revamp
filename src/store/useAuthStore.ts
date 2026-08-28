import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Order } from "@/types";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  smacNumber?: string;
  savedAddress?: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
}

interface AuthStore {
  user: User | null;
  orders: Order[];
  isLoggedIn: boolean;
  login: (email: string, name?: string) => void;
  logout: () => void;
  addOrder: (order: Order) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: {
        id: "usr-001",
        name: "Maria Santos",
        email: "maria.santos@example.com",
        phone: "+63 917 123 4567",
        smacNumber: "1008-8821-9920",
        savedAddress: {
          street: "Unit 1204, Tower 1, Residence Condominium",
          city: "Mandaluyong City",
          province: "Metro Manila",
          postalCode: "1550"
        }
      },
      orders: [
        {
          id: "SM-ORD-98214",
          date: "2026-08-15",
          items: [],
          subtotal: 2499,
          shippingFee: 100,
          discount: 0,
          total: 2599,
          status: "Delivered",
          shippingAddress: {
            fullName: "Maria Santos",
            email: "maria.santos@example.com",
            phone: "+63 917 123 4567",
            address: "Unit 1204, Tower 1, Residence Condominium",
            city: "Mandaluyong City",
            province: "Metro Manila",
            postalCode: "1550"
          },
          paymentMethod: "Credit Card (Visa)",
          trackingNumber: "TRK-2026-SM982"
        }
      ],
      isLoggedIn: true,

      login: (email, name = "Valued Customer") => {
        set({
          isLoggedIn: true,
          user: {
            id: `usr-${Date.now()}`,
            name,
            email,
            phone: "+63 917 000 0000",
            smacNumber: "1008-9900-1122"
          }
        });
      },

      logout: () => {
        set({ isLoggedIn: false, user: null });
      },

      addOrder: (order) => {
        set((state) => ({
          orders: [order, ...state.orders]
        }));
      }
    }),
    {
      name: "smstore-auth-storage"
    }
  )
);
