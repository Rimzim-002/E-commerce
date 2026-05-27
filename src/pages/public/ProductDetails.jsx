import { Heart, Minus, Plus, Star } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import ProductCard from '../../components/product/ProductCard';
import { useStore } from '../../store/useStore';
import { currency } from '../../utils/formatters';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const products = useStore((state) => state.products);
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const product = products.find((item) => item.id === id);
  const [active, setActive] = useState(product?.image);
  const [qty, setQty] = useState(1);
  const related = useMemo(() => products.filter((item) => item.category === product?.category && item.id !== id).slice(0, 4), [products, product, id]);

  useEffect(() => {
    setActive(product?.image);
    setQty(1);
  }, [product?.id, product?.image]);

  if (!product) return <section className="container-page py-12"><EmptyState title="Product not found" message="The product may have been removed." actionLabel="Back to shop" onAction={() => navigate('/products')} /></section>;
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <section className="container-page py-8 sm:py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="grid gap-4 md:grid-cols-[96px_1fr]">
          <div className="order-2 flex gap-3 overflow-x-auto pb-1 md:order-1 md:flex-col md:overflow-visible md:pb-0">
            {product.gallery.map((img) => <button key={img} onClick={() => setActive(img)} className={`shrink-0 overflow-hidden rounded-lg border-2 ${active === img ? 'border-brand' : 'border-transparent'}`}><img src={img} alt="" className="h-20 w-20 object-cover sm:h-24 sm:w-24" /></button>)}
          </div>
          <img src={active || product.image} alt={product.name} className="order-1 h-80 w-full rounded-lg object-cover shadow-soft sm:h-[460px] md:order-2 lg:h-[560px]" />
        </div>
        <div className="panel p-5 sm:p-7">
          <p className="font-bold text-brand">{product.category}</p>
          <h1 className="mt-2 text-3xl font-black text-ink sm:text-4xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3"><span className="flex items-center gap-1 font-bold text-amber-500"><Star size={18} fill="currentColor" /> {product.rating}</span><span className="text-sm text-slate-500">{product.reviews} reviews</span></div>
          <p className="mt-6 text-slate-600 leading-7">{product.description}</p>
          <div className="mt-6 flex flex-wrap items-end gap-3"><span className="text-3xl font-black sm:text-4xl">{currency(product.price)}</span><span className="text-lg text-slate-400 line-through">{currency(product.oldPrice)}</span><span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-bold text-coral">{product.discount}% off</span></div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex h-12 items-center rounded-lg border border-slate-300"><button className="px-4" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={17} /></button><span className="w-10 text-center font-bold">{qty}</span><button className="px-4" onClick={() => setQty(qty + 1)}><Plus size={17} /></button></div>
            <Button className="min-w-44 flex-1 sm:flex-none" onClick={() => addToCart(product, qty)}>Add to cart</Button>
            <Button variant="secondary" onClick={() => toggleWishlist(product)}><Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} /> Wishlist</Button>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-3"><span>In stock: {product.stock}</span><span>Free returns</span><span>Secure payment</span></div>
        </div>
      </div>
      <div className="mt-16">
        <div className="mb-6 flex items-end justify-between"><h2 className="text-3xl font-black text-ink">Related products</h2><Link to="/products" className="font-bold text-brand">View all</Link></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </div>
    </section>
  );
}
