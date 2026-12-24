"use client";

import CheckoutLeft from "@/components/checkoutpage/checkoutleft";
import CheckoutRight from "@/components/checkoutpage/checkoutRight";
import useCartStore from "@/stores/cartStore";
import Link from "next/link";

const CheckoutPage = () => {
  const { cart } = useCartStore();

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
