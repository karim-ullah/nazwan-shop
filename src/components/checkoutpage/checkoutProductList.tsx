import type { cartItemsType } from "@/types";
import Image from "next/image";

const CheckoutProductList = ({ cartItems }: { cartItems: cartItemsType }) => {
  if (!cartItems.length) {
    return <p className="mt-6 text-center">Your cart is empty.</p>;
  }

  return (
    <ul className="mt-6 space-y-6 border-b border-[#E2DACD] pb-8">
      {cartItems.map((item) => {
        const details = [item.selectedColor, item.selectedSize, `Qty ${item.quantity}`]
          .filter((value) => value && value !== "undefined")
          .join(" / ");

        return (
          <li
            key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
            className="flex gap-4 sm:gap-5"
          >
            <div className="h-24 w-20 shrink-0 bg-[#E2DACD]">
              {item.images[0] && (
                <Image
                  src={item.images[0]}
                  alt=""
                  width={80}
                  height={96}
                  className="size-full object-cover"
                />
              )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 wrap-anywhere">
              <span className="text-sm font-medium">{item.title}</span>
              <p className="text-xs">{details}</p>
              <span className="text-right text-sm font-medium">
                ৳{(item.price * item.quantity).toLocaleString("en-BD", {
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default CheckoutProductList;
