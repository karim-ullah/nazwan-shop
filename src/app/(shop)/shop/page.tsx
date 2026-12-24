import ShopHeader from "@/components/shoppage/shopHeader";
import ShopPageBody from "@/components/shoppage/shoppagebody";
import { getAllProducts } from "@/lib/actions/products/products";

export const metadata = {
  title: "Shop",
  description: "Welcome to Nazwan Shop",
};

const ShopPage = async() => {
  const res = await getAllProducts()
  const products = res.data
  return (
    <section>
      <ShopHeader />

      <main className="wrapper">
        <ShopPageBody products={products} />
      </main>
    </section>
  );
};

export default ShopPage;
