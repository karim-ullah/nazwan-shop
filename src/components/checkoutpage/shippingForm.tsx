"use client";
import { shippingFormInputs, shippingFormSchema } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
const ShippingForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<shippingFormInputs>({
    resolver: zodResolver(shippingFormSchema),
  });

  const onSubmit = () => undefined;

  return (
    <div className="mt-4 sm:mt-5">
      <form id="shipping-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <Field className="min-w-0 w-full">
            <FieldLabel htmlFor="name">Your Full Name</FieldLabel>
            <Input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="eg: Karim Ullah"
              {...register("name")}
            />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>
          <Field className="min-w-0 w-full">
            <FieldLabel htmlFor="phone">Your Phone Number</FieldLabel>
            <Input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="eg: 01*********"
              {...register("phone")}
            />
            {errors.phone && <FieldError>{errors.phone.message}</FieldError>}
          </Field>
        </div>
        <Field className="mt-4 min-w-0 w-full sm:mt-5">
          <FieldLabel htmlFor="address">Your Full Address</FieldLabel>
          <Input
            id="address"
            type="text"
            autoComplete="street-address"
            placeholder="eg: House 17, Road 7, Dhanmondi, Dhaka"
            {...register("address")}
          />
          {errors.address && <FieldError>{errors.address.message}</FieldError>}
        </Field>
      </form>
    </div>
  );
};

export default ShippingForm;
