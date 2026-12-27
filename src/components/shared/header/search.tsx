"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "@/lib/actions/products/products";
import type { productType, productsType } from "@/types";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ArrowUpRight, ImageOff, SearchIcon } from "lucide-react";

function SearchResult({ product }: { product: productType }) {
  const [failed, setFailed] = useState(false);
  const image = product.images?.find((src) =>
    typeof src === "string" && (/^\/(?!\/)/.test(src) || /^https?:\/\//i.test(src))
  );

  return (
    <li>
      <Link
        href={`/products/${product.id}`}
        className="group flex items-center gap-3 rounded-md p-2 transition-colors hover:bg-[#F3EEE4] focus-visible:bg-[#F3EEE4]"
      >
        <span className="relative grid h-16 w-14 shrink-0 place-items-center overflow-hidden rounded-md bg-[#F3EEE4]">
          {image && !failed ? (
            <Image src={image} alt="" fill sizes="56px" className="object-cover" onError={() => setFailed(true)} />
          ) : (
            <ImageOff aria-hidden size={18} className="text-muted-foreground" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 text-sm font-medium">{product.title}</span>
          <span className="mt-1 block text-sm font-semibold">৳{Number(product.price).toFixed(2)}</span>
        </span>
        <ArrowUpRight aria-hidden size={16} className="shrink-0 text-muted-foreground group-hover:text-primary" />
      </Link>
    </li>
  );
}

function SearchResults({ query }: { query: string }) {
  const [products, setProducts] = useState<productsType>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const result = await getAllProducts({ search: query, limit: 5 });
        if (!Array.isArray(result?.data)) throw new Error("Invalid product response");
        if (active) setProducts(result.data);
      } catch {
        if (active) setFailed(true);
      }
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <div className="absolute inset-x-0 top-full z-50 mt-2 max-h-[55dvh] overflow-y-auto rounded-xl border border-[#E7DDCD] bg-background p-2 shadow-xl shadow-[#2D241E]/10">
      {products?.length ? (
        <ul aria-label="Matching products" className="divide-y divide-[#F3EEE4]">
          {products.map((product) => <SearchResult key={product.id} product={product} />)}
        </ul>
      ) : (
        <p role="status" className="py-5 text-center text-sm text-muted-foreground">
          {failed ? "Could not load products." : products ? "No products found" : "Searching…"}
        </p>
      )}
    </div>
  );
}

const Search = () => {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const query = value.trim();

  return (
    <div
      className="relative min-w-0 w-full lg:w-[400px]"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          setOpen(false);
          setValue("");
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.querySelector("input")?.focus();
          setOpen(false);
        }
      }}
    >
      <InputGroup className="h-11 w-full min-w-0 rounded-md bg-[#F3EEE4] px-2">
        <InputGroupInput
          className="input:placeholder:font-inter font-regular text-sm"
          placeholder="Search products and more..."
          aria-label="Search products"
          autoComplete="off"
          value={value}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setValue(event.target.value);
            setOpen(true);
          }}
        />
        <InputGroupAddon align="inline-end">
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
      {open && query && <SearchResults key={query} query={query} />}
    </div>
  );
};

export default Search;
