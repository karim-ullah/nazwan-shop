"use client";

import { cartItemsType } from "@/types";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const CartOrderSummary = ({ cartItems }: { cartItems: cartItemsType }) => {
  const router = useRouter();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (!(totalQty > 0)) {
      toast.warning("Please add product to cart first");
      return;
    }

    router.push("/checkout");
  };

  return (
    <div className="bg-[#F3EEE4] p-8 rounded-2xl">
      <h3 className="font-cormorantGaramond text-[28px]">Order Summary</h3>
      <div className="flex-between mt-6">
        <p>
          Subtotal {totalQty} items
        </p>
        <h5>{totalPrice.toFixed(2)}</h5>
      </div>
      <div className="flex-between mt-6 pb-6 border-b">
        <p>Delivery</p>
        <h5>Free</h5>
      </div>
      <div className="flex-between mt-6">
        <h3 className="h3-bold">Total</h3>
        <h5>{totalPrice.toFixed(2)}</h5>
      </div>

      <p className="text-sm! mb-6">Taxes included. No hidden charges.</p>

      <Button
        type="button"
        className="w-full cursor-pointer"
        onClick={handleCheckout}
      >
        Continue to checkout
      </Button>
    </div>
  );
};

export default CartOrderSummary;
