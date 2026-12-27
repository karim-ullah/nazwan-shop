'use server'
import type { ProductFormData, productType } from "@/types";
import { serverFetch, serverMutation } from "../server"

// export const getApi = async()=>{
//     return serverFetch(`/api/hero`)

// }

// add product

export const addProduct = async(data: ProductFormData)=>{
    return serverMutation('/api/product', 'POST', data)
}

// get all products

// export const getAllProducts = async()=>{
//     return serverFetch('/api/product')
// }

interface ProductFilters {
  search?: string;
  category?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export const getAllProducts = async (
  filters: ProductFilters = {}
) => {
  const params = new URLSearchParams();

  params.set("search", filters.search || "");
  params.set("category", filters.category || "");
  params.set("sort", filters.sort || "newest");
  params.set("page", String(filters.page || 1));
  params.set("limit", String(filters.limit || 12));

  return serverFetch(`/api/product?${params.toString()}`);
};

// get single product by id

export const getSingleProduct = async(productId: productType["id"])=>{
    return serverFetch(`/api/single-product?productId=${productId}`)
}



