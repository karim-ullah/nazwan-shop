"use server";

import { cartItemsType, productType } from "@/types";
import { cartItems } from "../products";

type cartResponse = {
  success: boolean;
  message: string;
  cartItems?: cartItemsType;
};

export const addItemToCart = async (
  product: productType,
  qty: number = 1,
): Promise<cartResponse> => {
  console.log(product, "wanting product");

  // console.log(product, typeof productId)
  // if (qty > 1) {
  //   return {
  //     success: false,
  //     message: "Invalid Input",
  //   };
  // }

  const isExist = cartItems.some((item) => item.id === product.id);
  if (isExist) {
    return {
      success: false,
      message: "Already added",
    };
  }

  const updateCart = [...cartItems, {
    ...product,
    quantity: qty,
    selectedSize: product.sizes[0] ?? "",
    selectedColor: product.colors[0] ?? "",
  }];

  // console.log(updateCart);

  return {
    success: true,
    message: "Item Added to Cart",
    cartItems: updateCart,
  };
};
