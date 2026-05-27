import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Headphones, RefreshCcw, ShieldCheck, Star, Truck } from 'lucide-react';
import Button from '../../components/common/Button';
import ProductCard from '../../components/product/ProductCard';
import { categoriesSummary } from '../../data/products';
import { useStore } from '../../store/useStore';

export default function Home() {
  const products = useStore((state) => state.products);
  const featured = products.filter((p) => p.isFeatured).slice(0, 4);
  const best = products.filter((p) => p.isBestSeller).slice(0, 4);
  const trending = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
  const arrivals = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-teal-50 to-white" />
        <div className="container-page relative grid min-h-[680px] items-center gap-10 py-10 sm:py-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <span className="rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-brand">Spring edit up to 30% off</span>
            <h1 className="mt-6 max-w-3xl text-4xl font-black leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">Premium essentials for modern living.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Shop curated electronics, fashion, home, beauty, and fitness products with a fast, polished shopping experience from discovery to checkout.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as={Link} to="/products">Shop collection <ArrowRight size={18} /></Button>
              <Button as={Link} to="/products?sort=rating" variant="secondary">Explore best rated</Button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[['Free shipping', Truck], ['Secure checkout', ShieldCheck], ['4.8 average rating', Star]].map(([text, Icon]) => (
                <div key={text} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"><Icon className="text-brand" size={22} /><span className="text-sm font-bold">{text}</span></div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img className="h-80 w-full rounded-lg object-cover shadow-soft sm:h-[460px] lg:h-[560px]" src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1100&q=80" alt="Premium shopping collection" />
            <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/92 p-4 shadow-soft backdrop-blur sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
              <p className="text-sm font-bold text-slate-500">Featured drop</p>
              <h2 className="mt-1 text-2xl font-black text-ink">Client-ready store experience</h2>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs font-bold text-slate-500">
                <span className="rounded-lg bg-slate-50 p-3"><strong className="block text-lg text-ink">12k</strong> Orders</span>
                <span className="rounded-lg bg-slate-50 p-3"><strong className="block text-lg text-ink">48h</strong> Delivery</span>
                <span className="rounded-lg bg-slate-50 p-3"><strong className="block text-lg text-ink">24/7</strong> Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-ink py-5 text-white">
        <div className="container-page grid gap-4 text-sm font-bold sm:grid-cols-2 lg:grid-cols-4">
          {[['Certified quality', BadgeCheck], ['Fast dispatch', Truck], ['Easy returns', RefreshCcw], ['Priority support', Headphones]].map(([text, Icon]) => (
            <div key={text} className="flex items-center gap-3"><Icon className="text-orange-300" size={20} /> {text}</div>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><p className="eyebrow">Featured</p><h2 className="section-title">Curated products</h2></div>
          <Link to="/products" className="font-bold text-brand">View all</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <div className="mb-8"><p className="eyebrow">Departments</p><h2 className="section-title">Shop by category</h2></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {categoriesSummary.map((category) => (
              <Link to={`/products?category=${category.name}`} key={category.name} className="group relative overflow-hidden rounded-lg bg-slate-900 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <img src={category.image} alt={category.name} className="h-64 w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-60" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 to-transparent p-5 pt-16">
                  <h3 className="text-xl font-black text-white">{category.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-200">Explore collection</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><p className="eyebrow">Trending</p><h2 className="section-title">Loved by customers</h2></div>
          <Link to="/products?sort=rating" className="font-bold text-brand">Top rated</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{trending.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.8fr_1fr]">
        <div className="rounded-lg bg-ink p-8 text-white shadow-soft">
          <p className="font-bold text-orange-300">Limited offer</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">Upgrade your setup and save more this week.</h2>
          <p className="mt-4 text-slate-300">Bundle electronics and home office picks for automatic discounts at checkout.</p>
          <Button as={Link} to="/products" className="mt-7" variant="accent">Browse offers</Button>
        </div>
        <div>
          <div className="mb-6"><p className="eyebrow">Popular</p><h2 className="section-title">Best-selling products</h2></div>
          <div className="grid gap-6 sm:grid-cols-2">{best.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><p className="eyebrow">New arrivals</p><h2 className="section-title">Fresh in store</h2></div>
            <Link to="/products?sort=newest" className="font-bold text-brand">Shop newest</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{arrivals.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <div className="mb-8 text-center"><p className="eyebrow">Testimonials</p><h2 className="section-title">Trusted by shoppers</h2></div>
          <div className="grid gap-6 md:grid-cols-3">
            {['Beautiful storefront and checkout felt effortless.', 'The product filters are fast and the admin panel is practical.', 'Looks polished enough for a real premium retail brand.'].map((text, index) => (
              <div key={text} className="panel p-6">
                <div className="mb-3 flex text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
                <p className="text-slate-600">{text}</p>
                <p className="mt-5 font-bold text-ink">Client Review {index + 1}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
