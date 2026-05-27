import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import ProductCard from '../../components/product/ProductCard';
import { CATEGORIES } from '../../constants/app';
import { useProducts } from '../../hooks/useProducts';

const PAGE_SIZE = 8;

export default function ProductListing() {
  const [params, setParams] = useSearchParams();
  const urlSearch = params.get('search') || '';
  const urlCategory = params.get('category') || 'All';
  const urlSort = params.get('sort') || 'newest';
  const [filters, setFilters] = useState({
    search: urlSearch,
    category: urlCategory,
    min: 0,
    max: 500,
    sort: urlSort,
  });
  const [page, setPage] = useState(1);
  const products = useProducts(filters);
  const pages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
  const visible = useMemo(() => products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [products, page]);

  useEffect(() => {
    setFilters((current) => ({
      ...current,
      search: urlSearch,
      category: urlCategory,
      sort: urlSort,
    }));
  }, [urlSearch, urlCategory, urlSort]);

  useEffect(() => setPage(1), [filters]);

  const update = (key, value) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    const nextParams = {};
    if (next.search) nextParams.search = next.search;
    if (next.category && next.category !== 'All') nextParams.category = next.category;
    if (next.sort && next.sort !== 'newest') nextParams.sort = next.sort;
    setParams(nextParams);
  };

  return (
    <section className="container-page py-8 sm:py-10">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
        <p className="font-bold text-brand">Shop</p>
        <h1 className="text-3xl font-black text-ink sm:text-4xl">All products</h1>
        </div>
        <p className="max-w-md text-sm leading-6 text-slate-500">Search, sort, and filter the catalog with storefront-ready controls.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="panel h-fit space-y-5 p-5 lg:sticky lg:top-24">
          <label className="block"><span className="label">Search</span><input className="input" value={filters.search} onChange={(e) => update('search', e.target.value)} placeholder="Headphones, tote, lamp" /></label>
          <label className="block"><span className="label">Category</span><select className="input" value={filters.category} onChange={(e) => update('category', e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
          <div className="grid grid-cols-2 gap-3">
            <label><span className="label">Min</span><input className="input" type="number" value={filters.min} onChange={(e) => update('min', e.target.value)} /></label>
            <label><span className="label">Max</span><input className="input" type="number" value={filters.max} onChange={(e) => update('max', e.target.value)} /></label>
          </div>
          <label className="block"><span className="label">Sort</span><select className="input" value={filters.sort} onChange={(e) => update('sort', e.target.value)}>
            <option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Rating</option>
          </select></label>
        </aside>
        <div>
          <div className="mb-4 flex items-center justify-between text-sm text-slate-500"><span>{products.length} products found</span><span>Page {page} of {pages}</span></div>
          {visible.length ? <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div> : <EmptyState title="No products found" message="Try changing your search, category, or price range." />}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => <button key={i} onClick={() => setPage(i + 1)} className={`h-10 w-10 rounded-lg text-sm font-bold ${page === i + 1 ? 'bg-ink text-white' : 'bg-white text-slate-600'}`}>{i + 1}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
