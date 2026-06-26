const BASE = 'https://dummyjson.com';

/**
 * Fetch all products (up to 200).
 * Used as the queryFn for TanStack Query.
 */
export async function fetchAllProducts() {
  const res = await fetch(
    `${BASE}/products?limit=200&select=id,title,category,price,rating,thumbnail,stock,brand,description,discountPercentage`
  );
  if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`);
  const data = await res.json();
  return data.products; // Product[]
}

export const PRODUCTS_QUERY_KEY = ['products'];
