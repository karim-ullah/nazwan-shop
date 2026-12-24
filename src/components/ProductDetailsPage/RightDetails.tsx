"use client";
import { BangladeshiTaka, DotIcon, MinusIcon, PlusIcon } from "lucide-react";
import { Checkbox } from "../ui/checkbox";
import { FieldLabel } from "../ui/field";
import { useState } from "react";
import { Button } from "../ui/button";
import { addItemToCart } from "@/lib/actions/cart.actions";
import { useRouter } from "next/navigation";
import { productType } from "@/types";
import useCartStore from "@/stores/cartStore";
import { toast } from "react-toastify";

const RightDetails = ({ product }: { product: productType }) => {
  const router = useRouter();

  const [selectedSize, setSelectedSize] = useState(`${product.sizes[0]}`);
  const [selectedColor, setSelectedColor] = useState(`${product.colors[0]}`);
  const [qty, setQty] = useState(1);

  const { addToCart } = useCartStore();

  

  const handleAddToCart = async () => {
    addToCart({
      ...product,
      quantity: qty,
      selectedSize,
      selectedColor,
    });

    toast.success('added to cart')
    router.push('/cart')
  };

  const handleBuyNow = ()=>{
    addToCart({
      ...product,
      quantity: qty,
      selectedSize,
      selectedColor,
    });
    router.push('/checkout')
  }

  return (
    <div className="pr-0 md:pr-12">
      <p className="uppercase">THE SIGNATURE COLLECTION</p>
      <h3 className="mt-5">{product?.name}</h3>
      <span className="text-foreground font-medium text-[28px] font-inter flex items-center my-5">
        <BangladeshiTaka size={20} />
        {product.instock ? (
          product?.price.toFixed(2)
        ) : (
          <span className="text-sm">Out of Stock</span>
        )}
      </span>
      <p className="border-b pb-5">
        Quiet elegance, made for every day. Breathable premium cotton, delicate
        embroidery and a beautifully tailored regular fit.
      </p>

      {/* Colors Area */}

      <h4 className="pt-5">Color: {selectedColor}</h4>

      <div className="mt-5">
        <div className="flex gap-4 items-center">
          {product?.colors.map((color, index) => (
            <div
              key={index}
              className="flex gap-2 items-center cursor-pointer capitalize"
            >
              <Checkbox
                checked={selectedColor === color}
                onCheckedChange={() => setSelectedColor(color)}
                id={color}
                name={color}
              />
              <FieldLabel htmlFor={color} className="font-normal">
                {color}
              </FieldLabel>
            </div>
          ))}
        </div>
      </div>

      {/* Sizes Area */}

      <h4 className="pt-5">Size: {selectedSize}</h4>
      <div className="mt-5 space-x-4">
        {product.sizes.map((size, index) => (
          <Button
            key={index}
            className={"cursor-pointer capitalize"}
            variant={`${selectedSize !== size ? "outline" : ""}`}
            onClick={() => setSelectedSize(size)}
          >
            {size}
          </Button>
        ))}
      </div>

      {/* order item and add-to-cart area */}
      <div className="flex gap-4 mt-8">
        <Button
          variant={"outline"}
          className={"flex justify-center items-center gap-6"}
        >
          <span
            onClick={() => setQty((prev) => Math.max(1, prev - 1))}
            className="cursor-pointer"
          >
            <MinusIcon />
          </span>
          <span>{qty}</span>
          <span onClick={() => setQty(qty + 1)} className="cursor-pointer">
            <PlusIcon />
          </span>
        </Button>
        <Button
          onClick={handleAddToCart}
          className={"flex-1 cursor-pointer"}
          disabled={product.instock ? false : true}
        >
          Add To Cart
        </Button>
      </div>
      {/* Buy now button */}
      <div className="flex">
        <Button
          onClick={handleBuyNow}
          variant={"outline"}
          disabled={product.instock ? false : true}
          className={"w-full mt-3 cursor-pointer"}
        >
          Buy Now
        </Button>
      </div>

      <div>
        <p className="flex items-center gap-2 font-inter font-medium mt-3">
          {" "}
          <span className="w-2 h-2 bg-primary rounded-full"></span>
          {product.instock ? "In stock - ready to ship" : "Out of Stock"}
        </p>
        <p className="my-1">
          Delivery in 2–4 business days · Cash on delivery available
        </p>
        <p>Easy 7-day exchanges / Secure checkout</p>
      </div>
    </div>
  );
};

export default RightDetails;
