import { cartItemsType } from "@/types";
import CartItemProductCard from "./cartItemProductCard";

const CartProductList = ({ cartItems }: { cartItems: cartItemsType }) => {
  return (
    <div className="mt-6 min-w-0 w-full sm:mt-8">
      <div className="hidden border-b pb-3 text-sm font-medium uppercase sm:flex sm:items-center sm:justify-between">
        <p className="min-w-0 flex-1">Product</p>
        <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
          <p>Quantity</p>
          <p>Total</p>
        </div>
      </div>
      <div className="w-full">
        {cartItems.length <= 0 ? (
          <div className="mt-5 flex min-h-24 items-center justify-center text-center text-sm text-[#6B625A]">
            No product in cart
          </div>
        ) : (
          cartItems.map((cartItem) => (
            <CartItemProductCard
              key={`${cartItem.id}-${cartItem.selectedSize}-${cartItem.selectedColor}`}
              cartItem={cartItem}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CartProductList;
