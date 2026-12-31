"use client";

import CheckoutLeft from "@/components/checkoutpage/checkoutleft";
import CheckoutRight from "@/components/checkoutpage/checkoutRight";
import useCartStore from "@/stores/cartStore";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { toast } from "react-toastify";

const CheckoutPage = () => {
  const router = useRouter();
  // The server cannot read the cart saved in localStorage.
  const cart = useSyncExternalStore(
    useCartStore.subscribe,
    () => useCartStore.getState().cart,
    () => null,
  );
  const hasItems = cart?.some((item) => item.quantity > 0);

  useEffect(() => {
    if (hasItems === false) {
      toast.warning("Please add product to cart first", { toastId: "empty-cart" });
      router.replace("/cart");
    }
  }, [hasItems, router]);

  if (!cart || !hasItems) return null;

  return (
    <div className="wrapper py-5 sm:py-8 lg:py-10">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm text-[#6B625A]">
          <li>
            <Link
              href="/"
              className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            Checkout
          </li>
        </ol>
      </nav>

      <h1 className="mt-4 font-cormorantGaramond text-4xl font-medium sm:text-5xl">
        Checkout
      </h1>

      <div className="mt-6 grid min-w-0 grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.85fr)] lg:gap-10 xl:gap-14">
        <CheckoutLeft />
        <CheckoutRight cartItems={cart} />
      </div>
    </div>
  );
};

export default CheckoutPage;
