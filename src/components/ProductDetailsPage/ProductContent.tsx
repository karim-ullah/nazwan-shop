import Image from "next/image";

import RightDetails from "./RightDetails";
import Link from "next/link";
import { productType } from "@/types";
const ProductContent = async ({ product }: { product: productType }) => {
  return (
    <div>
      <p>
        <Link href={"/"}>Home</Link> / Panjabi / Signature Ivory Panjabi
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-10">
        {/* Left */}
        <div className="relative w-full h-full aspect-square">
          {product?.images && (
            <Image
              src={product.images[0]}
              fill
              priority
              alt={product?.title}
              className="object-cover"
            />
          )}
        </div>
        {/* Right */}

        <RightDetails product={product} />
      </div>

      <div>
        <h3 className="h3-bold">Description</h3>
        <p>{product.description}</p>
      </div>
    </div>
  );
};

export default ProductContent;
