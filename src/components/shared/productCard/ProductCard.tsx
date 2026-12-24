import { productType } from "@/types";
import { BangladeshiTakaIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ product }: {product: productType}) => {
  console.log('product from rq:', product)
  const price = Number(product.price)
  return (
    <Link href={`/products/${product.id}`}>
      <div className="cursor-pointer group overflow-hidden">
        <div className="relative overflow-hidden min-w-[310px] min-h-[340px]">
          <Image
            src={product.images?.[0]}
            fill
            priority
            className="object-cover transition-transform ease-in-out duration-500 group-hover:scale-105"
            alt={product.title}
          />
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
