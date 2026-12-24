import { cartActionType, cartStoreStateType } from "@/types";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
const useCartStore = create<cartStoreStateType & cartActionType>()(
  persist(
    (set) => ({
      cart: [],
      addToCart: (product) =>
        set((state) => {
          const isSameVariant = (item: typeof product) =>
            item.id === product.id &&
            item.selectedSize === product.selectedSize &&
            item.selectedColor === product.selectedColor;

          const existingItem = state.cart.some(isSameVariant);

          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                isSameVariant(item)
                  ? {
                      ...item,
                      quantity:
                        item.quantity + Math.max(1, product.quantity),
                    }
                  : item,
              ),
            };
          }

          return {
            cart: [
              ...state.cart,
              { ...product, quantity: Math.max(1, product.quantity) },
            ],
          };
        }),
      updateQuantity: (product, change) =>
        set((state) => ({
          cart: state.cart.map((item) => {
            const isSameVariant =
              item.id === product.id &&
              item.selectedSize === product.selectedSize &&
              item.selectedColor === product.selectedColor;

            return isSameVariant
              ? { ...item, quantity: Math.max(1, item.quantity + change) }
              : item;
          }),
        })),
      removeFromCart: (product) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) =>
              !(
                item.id === product.id &&
                item.selectedSize === product.selectedSize &&
                item.selectedColor === product.selectedColor
              ),
          ),
        })),
      clearCart: () => set({ cart: [] }),
    }),

    {
      name: "cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default useCartStore;
