import { productsType } from "@/types";
import ProductCard from "../shared/productCard/ProductCard";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type ResultsProps = {
  products: productsType;
  sort: string;
  setSort: (value: string) => void;
  search: string;
  setSearch: (value: string) => void;
  page: number;
  setPage: (value: number) => void;
  hasNext: boolean;
  status: string;
};

const ShopPageRight = ({
  products, sort, setSort, search, setSearch, page, setPage, hasNext, status,
}: ResultsProps) => {
  const items = [
    { label: "Newest", value: "newest" },
    { label: "Oldest", value: "oldest" },
    { label: "Price: Low to High", value: "price-asc" },
    { label: "Price: High to Low", value: "price-desc" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center gap-3">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products"
          className="rounded-md border px-3 py-2"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select items={items} value={sort} onValueChange={(value) => setSort(value ?? "newest")}>
          <SelectTrigger aria-label="Sort products" className="w-full max-w-50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <p role="status" className={products.length ? "mt-4" : "mt-4 text-center h-screen"}>
        {status || (products.length ? `Showing ${products.length} products` : "No products found")}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {(page > 1 || hasNext) && (
        <nav aria-label="Product pages" className="flex items-center justify-center gap-4">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page}</span>
          <button disabled={!hasNext} onClick={() => setPage(page + 1)}>Next</button>
        </nav>
      )}
    </div>
  );
};

export default ShopPageRight;
