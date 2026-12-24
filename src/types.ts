import { z } from "zod";

export type productType = {
  id: string | number;
  title: string;
  shortDesccription: string;
  description: string;
  price: number;
  comparePrice?: number;
  sizes: string[];
  colors: string[];
  category: string;
  images: string[];
  ratings?: number | string;
  sku?: string;
  status: string;
  stock: number;
};

export type productsType = productType[];

export type cartItemType = productType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type cartItemsType = cartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z
    .string()
    .min(11, "Phone number must be 11 digits")
    .max(11, "Phone number must be 11 digits")
    .regex(/^[0-9]+$/, "Phone number must be a number")
    ,
  address: z.string().min(1, "Address is required"),
});


export type shippingFormInputs = z.infer<typeof shippingFormSchema>

const numberFromInput = (requiredMessage: string) =>
  z
    .string()
    .min(1, requiredMessage)
    .transform(Number)
    .pipe(z.number().finite());

export const productFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  shortDescription: z.string().trim().optional(),
  description: z.string().trim().min(1, "Description is required"),
  images: z.array(z.url("Invalid image URL")),
  price: numberFromInput("Price is required").pipe(
    z.number().positive("Price must be greater than 0"),
  ),
  comparePrice: z
    .string()
    .transform((value) => (value === "" ? undefined : Number(value)))
    .pipe(z.number().nonnegative("Compare price cannot be negative").optional()),
  sku: z.string().trim().optional(),
  stock: numberFromInput("Stock is required").pipe(
    z
      .number()
      .int("Stock must be a whole number")
      .nonnegative("Stock cannot be negative"),
  ),
  status: z.enum(["draft", "active"]),
  category: z.string().min(1, "Category is required"),
  sizes: z.array(z.string().trim().min(1)),
  colors: z.array(z.string().trim().min(1)),
});

export type ProductFormInputs = z.input<typeof productFormSchema>;
export type ProductFormData = z.output<typeof productFormSchema>;


export type cartStoreStateType = {
  cart: cartItemsType;

}

export type cartActionType = {
  addToCart: (product: cartItemType)=> void;
  updateQuantity: (product: cartItemType, change: number)=> void;
  removeFromCart: (product: cartItemType)=> void;
  clearCart: ()=> void;
}
