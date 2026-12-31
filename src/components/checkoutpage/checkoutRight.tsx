import { cartItemsType } from "@/types";
import CheckoutProductList from "./checkoutProductList";

const CheckoutRight = ({ cartItems }: { cartItems: cartItemsType }) => {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <aside
      className="order-1 min-w-0 self-start rounded-2xl bg-[#F3EEE4] p-4 sm:p-6 lg:order-2 lg:sticky lg:top-6 xl:p-8"
      aria-labelledby="order-summary-heading"
    >
      <h2
        id="order-summary-heading"
        className="font-cormorantGaramond text-3xl font-medium"
      >
        Order Summary
      </h2>
      <CheckoutProductList cartItems={cartItems} />
      <div className="mt-6 flex items-start justify-between gap-4">
        <p>Subtotal ({totalQuantity} items)</p>
        <h5 className="shrink-0">{totalPrice.toFixed(2)}</h5>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 border-b pb-5">
        <p>Delivery</p>
        <h5 className="shrink-0">Free</h5>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <h3 className="text-2xl font-bold">Total</h3>
        <h5 className="shrink-0">{totalPrice.toFixed(2)}</h5>
      </div>

      <p className="mt-1 text-sm!">Taxes included. No hidden charges.</p>
    </aside>
  );
};

export default CheckoutRight;
