import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set) => ({
      cart: [],
      orders: [], // 1. New Array for Past Orders

      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      addToCart: (product) => set((state) => {
        const existingItem = state.cart.find((item) => item.id === product.id);
        if (existingItem) {
          return {
            cart: state.cart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          };
        } else {
          return { cart: [...state.cart, { ...product, quantity: 1 }] };
        }
      }),

      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter((item) => item.id !== productId),
      })),

      clearCart: () => set({ cart: [] }),

      // 2. New Action: Checkout (Move Cart -> Orders)
      checkout: () => set((state) => ({
        orders: [...state.orders, { 
          id: Date.now(), 
          date: new Date().toLocaleDateString(), 
          items: state.cart,
          total: state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
        }],
        cart: [], // Clear cart after checkout
      })),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ cart: state.cart, orders: state.orders }), // Save orders too!
    }
  )
);

export default useCartStore;