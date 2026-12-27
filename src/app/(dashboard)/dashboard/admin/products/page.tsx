import { DataTable } from "@/components/dashboard/admin/product/data-table";
import { getAllProducts } from "@/lib/actions/products/products";

export default async function ProductsPage() {
  const { data: products } = await getAllProducts();

  return <DataTable data={products ?? []} />;
}
