"use client";
import { cartItemType } from "@/types";
import Image from "next/image";
import { BangladeshiTakaIcon, MinusIcon, PlusIcon } from "lucide-react";
import useCartStore from "@/stores/cartStore";

const CartItemProductCard = ({ cartItem }: { cartItem: cartItemType }) => {
  const { removeFromCart, updateQuantity } = useCartStore();

  return (
    <div className="mt-5 flex min-w-0 flex-col gap-4 border-b pb-5 last:border-b-0 last:pb-0 sm:flex-row sm:items-stretch sm:justify-between sm:gap-5">
      {/* image and name */}

      <div className="flex min-w-0 flex-1 items-stretch gap-3 sm:gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-md">
          <Image
            src={Object.values(cartItem.images)[0]}
            fill
            alt={cartItem.title}
            className="object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-start py-1">
          <div className="min-w-0 w-full">
            <h5 className="break-words line-clamp-1">{cartItem.title}</h5>
            <p className="mt-1 break-words">
              {cartItem.selectedColor} / Size: {cartItem.selectedSize}
            </p>
          </div>
          <div className="mt-auto">
            <button
              type="button"
              onClick={() => removeFromCart(cartItem)}
              className="mt-2 min-h-8 cursor-pointer text-sm underline-offset-4 hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* qty and total */}

      <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
        <div>
          <div
            role="group"
            aria-label={`Change quantity for ${cartItem.title}`}
            className="flex min-h-11 items-center justify-center gap-3 rounded-md border px-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => updateQuantity(cartItem, -1)}
              disabled={cartItem.quantity <= 1}
              aria-label={`Decrease quantity of ${cartItem.title}`}
              className="flex size-6 cursor-pointer items-center justify-center"
            >
              <MinusIcon aria-hidden="true" />
            </button>
            <span>{cartItem.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(cartItem, 1)}
              aria-label={`Increase quantity of ${cartItem.title}`}
              className="flex size-6 cursor-pointer items-center justify-center"
            >
              <PlusIcon aria-hidden="true" />
            </button>
          </div>
        </div>
        <div>
          <h5 className="flex items-center justify-center whitespace-nowrap">
            <BangladeshiTakaIcon size={18} aria-hidden="true" />{" "}
            {(cartItem.price * cartItem.quantity).toFixed(2)}
          </h5>
        </div>
      </div>
    </div>
  );
};

export default CartItemProductCard;
