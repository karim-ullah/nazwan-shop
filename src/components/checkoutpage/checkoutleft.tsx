import ShippingForm from "./shippingForm";
import { Button } from "../ui/button";

const CheckoutLeft = () => {
  return (
    <section
      className="order-2 min-w-0 lg:order-1"
      aria-labelledby="delivery-heading"
    >
      <div>
        <h2
          id="delivery-heading"
          className="font-cormorantGaramond text-3xl font-medium sm:text-4xl"
        >
          Delivery Details
        </h2>
        <ShippingForm />

        <fieldset className="mt-8 sm:mt-10">
          <legend className="font-cormorantGaramond text-3xl font-medium sm:text-4xl">
            Payment Method
          </legend>
          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-amber-300 bg-white/40 p-4 sm:mt-5 sm:p-5">
            <input
              type="radio"
              name="payment-method"
              value="cash-on-delivery"
              defaultChecked
              className="mt-1 size-4 shrink-0 accent-primary"
            />
            <span className="min-w-0">
              <span className="block text-base font-medium">Cash on delivery</span>
              <span className="mt-1 block text-sm leading-5 text-[#6B625A]">
                Pay when your order arrives. No advance payment.
              </span>
            </span>
          </label>
        </fieldset>

        <Button
          form="shipping-form"
          type="submit"
          size="lg"
          className="mt-5 min-h-12 w-full cursor-pointer rounded-lg sm:mt-6"
        >
          Place order
        </Button>
      </div>
    </section>
  );
};

export default CheckoutLeft;
