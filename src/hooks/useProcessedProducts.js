import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { fetchAllProducts, PRODUCTS_QUERY_KEY } from '../services/productService';
import { useDebounce } from './useDebounce';
import {
  selectSearchQuery,
  selectSelectedCategories,
  selectSortOption,
  selectCurrentPage,
} from '../features/filters/filtersSlice';

export const PRODUCTS_PER_PAGE = 10;

export function useProcessedProducts() {
  const { data: allProducts = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn:  fetchAllProducts,
    staleTime: 5 * 60 * 1000,   // 5 min — don't re-fetch if fresh
    gcTime:    30 * 60 * 1000,  // keep in cache 30 min
    retry: 2,
  });

  const rawSearch          = useSelector(selectSearchQuery);
  const selectedCategories = useSelector(selectSelectedCategories);
  const sortOption         = useSelector(selectSortOption);
  const currentPage        = useSelector(selectCurrentPage);
  const debouncedSearch    = useDebounce(rawSearch, 500);

  const categories = useMemo(() => {
    const cats = [...new Set(allProducts.map((p) => p.category))].sort();
    return cats;
  }, [allProducts]);

  const processed = useMemo(() => {
    let result = [...allProducts];

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q));
    }

    switch (sortOption) {
      case 'price_asc':   result.sort((a, b) => a.price - b.price);    break;
      case 'price_desc':  result.sort((a, b) => b.price - a.price);    break;
      case 'rating_desc': result.sort((a, b) => b.rating - a.rating);  break;
      case 'name_asc':    result.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }

    return result;
  }, [allProducts, selectedCategories, debouncedSearch, sortOption]);

  const totalPages = Math.max(1, Math.ceil(processed.length / PRODUCTS_PER_PAGE));

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return processed.slice(start, start + PRODUCTS_PER_PAGE);
  }, [processed, currentPage]);

  return {
    allProducts,
    paginated,
    processed,
    totalProducts: processed.length,
    totalPages,
    currentPage,
    categories,
    isLoading,
    isError,
    error,
    refetch,
  };
}
