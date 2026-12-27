"use client";

import type { productType } from "@/types";
import { useState } from "react";
import { BangladeshiTakaIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ product }: {product: productType}) => {
  const price = Number(product.price);
  const [failedSrc, setFailedSrc] = useState<string>();
  const imageSrc = Array.isArray(product.images)
    ? product.images
        .map((src) => (typeof src === "string" ? src.trim() : ""))
        .find((src) =>
          (src.startsWith("/") && !src.startsWith("//")) ||
          (/^https?:\/\//i.test(src) && URL.canParse(src))
        )
    : undefined;
  return (
    <Link href={`/products/${product.id}`}>
      <div className="cursor-pointer group overflow-hidden">
        <div className="relative overflow-hidden min-w-[310px] min-h-[340px]">
          {imageSrc && imageSrc !== failedSrc ? (
            <Image
              src={imageSrc}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform ease-in-out duration-500 group-hover:scale-105"
              alt={product.title || "Product image"}
              onError={() => setFailedSrc(imageSrc)}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-muted text-muted-foreground">
              Image unavailable
            </div>
          )}
        </div>
        <div className="mt-4">
          <h5 className="mb-2">{product.title}</h5>
          <p>{product.shortDesccription}</p>
        </div>
        <div className="flex-between mt-3">
          <h5 className="flex justify-center items-center">
            <BangladeshiTakaIcon size={18} /> {Number.isFinite(price) ? price.toFixed(2) : "0.00"}
          </h5>
          <p className="flex gap-1 items-center">
            <StarIcon size={12} /> {product.ratings ? product.ratings : 'Not Rated Yet'}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
