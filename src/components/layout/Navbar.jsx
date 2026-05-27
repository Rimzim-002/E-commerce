import { Heart, Menu, Search, ShoppingBag, ShieldCheck, Sparkles, Truck, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import { useStore } from '../../store/useStore';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'Account', to: '/dashboard' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const cartCount = useStore((state) => state.cart.reduce((sum, item) => sum + item.quantity, 0));
  const wishlistCount = useStore((state) => state.wishlist.length);
  const authUser = useStore((state) => state.authUser);
  const logout = useStore((state) => state.logout);

  const submit = (event) => {
    event.preventDefault();
    navigate(`/products?search=${encodeURIComponent(query)}`);
    setOpen(false);
  };

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="hidden border-b border-slate-100 bg-ink py-2 text-white lg:block">
        <div className="container-page flex items-center justify-between text-xs font-semibold">
          <span className="flex items-center gap-2"><Truck size={14} /> Free shipping over $150</span>
          <span className="flex items-center gap-2"><Sparkles size={14} /> New arrivals added weekly</span>
          <span>Support: hello@luxemarket.com</span>
        </div>
      </div>
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-2xl font-black tracking-tight text-ink">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-white"><ShoppingBag size={20} /></span>
          LuxeMarket
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `text-sm font-semibold ${isActive ? 'text-brand' : 'text-slate-600 hover:text-ink'}`}>
              {item.label}
            </NavLink>
          ))}
          {authUser?.role === 'admin' && <NavLink to="/admin" className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-ink"><ShieldCheck size={16} /> Admin</NavLink>}
        </nav>
        <form onSubmit={submit} className="hidden w-full max-w-md items-center rounded-full border border-slate-200 bg-slate-50 px-4 shadow-inner lg:flex">
          <Search size={18} className="text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="w-full bg-transparent px-3 py-3 text-sm outline-none" />
        </form>
        <div className="flex items-center gap-2">
          <Link to="/dashboard" className="relative grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-ink hover:shadow-md" aria-label="Wishlist">
            <Heart size={19} />
            {wishlistCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-xs font-bold text-white">{wishlistCount}</span>}
          </Link>
          <Link to="/cart" className="relative grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-ink hover:shadow-md" aria-label="Cart">
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">{cartCount}</span>}
          </Link>
          {authUser ? (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/dashboard" className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-ink transition hover:bg-teal-50 hover:text-brand"><User size={16} /> {authUser.name.split(' ')[0]}</Link>
              <Button variant="ghost" onClick={handleLogout}>Logout</Button>
            </div>
          ) : (
            <Button as={Link} to="/login" className="hidden md:inline-flex">Login</Button>
          )}
          <Button variant="ghost" className="h-11 w-11 px-0 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-page space-y-4 py-4">
            <form onSubmit={submit} className="flex items-center rounded-lg border border-slate-200 bg-slate-50 px-4">
              <Search size={18} className="text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="w-full bg-transparent px-3 py-3 text-sm outline-none" />
            </form>
            {[...navItems, ...(authUser?.role === 'admin' ? [{ label: 'Admin', to: '/admin' }] : [])].map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="block py-2 font-semibold text-slate-700">{item.label}</Link>
            ))}
            {authUser ? <Button variant="secondary" onClick={handleLogout}>Logout</Button> : <Button as={Link} to="/login">Login</Button>}
          </div>
        </div>
      )}
    </header>
  );
}
