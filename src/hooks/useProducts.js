import { useMemo } from 'react';
import { useStore } from '../store/useStore';

export function useProducts(filters = {}) {
  const products = useStore((state) => state.products);

  return useMemo(() => {
    let result = [...products];
    const { search = '', category = 'All', min = 0, max = 1000, sort = 'newest' } = filters;

    if (search) {
      result = result.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (category && category !== 'All') {
      result = result.filter((product) => product.category === category);
    }
    result = result.filter((product) => product.price >= Number(min || 0) && product.price <= Number(max || 1000));

    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return result;
  }, [filters, products]);
}
