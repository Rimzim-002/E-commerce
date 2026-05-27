import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import { useStore } from '../../store/useStore';
import { currency } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-soft">
      <Link to={`/products/${product.id}`} className="relative block aspect-[4/5] overflow-hidden bg-slate-100">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-black text-coral shadow-sm">
          <Zap size={13} fill="currentColor" /> {product.discount}% off
        </span>
      </Link>
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">{product.category}</p>
            <Link to={`/products/${product.id}`} className="mt-1 line-clamp-2 block min-h-12 font-bold text-ink hover:text-brand">
              {product.name}
            </Link>
          </div>
          <button
            className={`grid h-10 w-10 place-items-center rounded-full border transition ${isWishlisted ? 'border-red-200 bg-red-50 text-red-600' : 'border-slate-200 text-slate-500 hover:text-red-600'}`}
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle wishlist"
          >
            <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="flex items-center gap-1 font-semibold text-amber-500">
            <Star size={16} fill="currentColor" /> {product.rating}
          </span>
          <span className="text-slate-400">{product.reviews} reviews</span>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div>
            <span className="text-xl font-black text-ink">{currency(product.price)}</span>
            <span className="ml-2 text-sm text-slate-400 line-through">{currency(product.oldPrice)}</span>
          </div>
          <span className="rounded-full bg-teal-50 px-2 py-1 text-xs font-bold text-brand">{product.stock} left</span>
        </div>
        <Button className="w-full shadow-sm" onClick={() => addToCart(product)}>
          <ShoppingCart size={17} /> Add to cart
        </Button>
      </div>
    </article>
  );
}
