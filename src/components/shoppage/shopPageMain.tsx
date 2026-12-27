"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getAllProducts } from "@/lib/actions/products/products";
import type { productsType } from "@/types";
import ShopHeader from "./shopHeader";
import ShopPageBody from "./shoppagebody";

const limit = 12;

type Results = {
  query: string;
  products: productsType;
  total?: number;
  failed?: boolean;
};

function Shop() {
  const params = useSearchParams();
  const search = params.get("search") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") || "newest";
  const requestedPage = Number(params.get("page"));
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const query = params.toString();
  const [results, setResults] = useState<Results>();

  function updateFilters(changes: Partial<Record<"search" | "category" | "sort" | "page", string>>) {
    const url = new URL(window.location.href);
    if (!changes.page) url.searchParams.delete("page");
    for (const [key, value] of Object.entries(changes)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href === window.location.href) return;
    if (changes.search !== undefined && url.searchParams.has("search") && params.has("search")) {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
    }
  }

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const result = await getAllProducts({
          search,
          category,
          sort,
          page,
          limit,
        });
        if (!active) return;
        if (!Array.isArray(result?.data)) throw new Error("Invalid product response");
        const total = result.meta?.total ?? result.pagination?.total ?? result.totalProducts ?? result.total;
        setResults({ query, products: result.data, total });
      } catch (error) {
        if (!active) return;
        console.error("Failed to fetch products:", error);
        setResults({ query, products: [], failed: true });
      }
    }, search ? 300 : 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, search, category, sort, page]);

  const current = results?.query === query ? results : undefined;
  const products = current?.products ?? [];
  const end = (page - 1) * limit + products.length;

  return (
    <div>
      <ShopHeader totalProducts={current?.total} />
      <main className="wrapper">
        <ShopPageBody
          category={category}
          setCategory={(value) => updateFilters({ category: value })}
          clearFilters={() => updateFilters({ search: "", category: "", sort: "" })}
          products={products}
          sort={sort}
          setSort={(value) => updateFilters({ sort: value })}
          search={search}
          setSearch={(value) => updateFilters({ search: value })}
          page={page}
          setPage={(value) => updateFilters({ page: String(value) })}
          hasNext={current?.total == null ? products.length === limit : end < current.total}
          status={!current ? "Loading products…" : current.failed ? "Could not load products." : ""}
        />
      </main>
    </div>
  );
}

export default function ShopPageMain() {
  return <Suspense fallback={<p className="text-center">Loading products…</p>}><Shop /></Suspense>;
}
