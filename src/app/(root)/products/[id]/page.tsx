import ProductContent from "@/components/ProductDetailsPage/ProductContent";
import { getSingleProduct } from "@/lib/actions/products/products";
import { Suspense } from "react";

type productDetailsProps = {
  params: Promise<{
    id: string
  }>
}

const ProductDetailsPage = async({ params }: productDetailsProps) => {

  const {id} = await params
  const res = await getSingleProduct(id)
  const product = res.data


  return (
    <section className="my-8">
      <Suspense
        fallback={
          <div className="container mx-auto py-10">
            Loading product details... 
          </div>
        }
      >
        <ProductContent product={product} />
      </Suspense>
    </section>
  );
};

export default ProductDetailsPage;
