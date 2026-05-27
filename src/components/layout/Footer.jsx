import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import Button from '../common/Button';

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="container-page border-b border-white/10 py-10">
        <div className="grid gap-5 rounded-lg bg-white/10 p-6 lg:grid-cols-[1fr_440px] lg:items-center">
          <div>
            <p className="font-bold text-orange-300">Join the list</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Get drops, discounts, and style notes first.</h2>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input className="min-h-12 flex-1 rounded-lg border border-white/15 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-slate-400 focus:border-orange-300" placeholder="Email address" type="email" />
            <Button variant="accent" type="submit">Subscribe</Button>
          </form>
        </div>
      </div>
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-black">LuxeMarket</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">A polished ecommerce frontend built for high-converting storefronts, smooth checkout flows, and client-ready admin operations.</p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Twitter, Facebook, Linkedin].map((Icon, index) => (
              <span key={index} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-slate-200">
                <Icon size={17} />
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold">Shop</h3>
          <div className="mt-3 space-y-2 text-sm text-slate-300">
            <Link className="block hover:text-white" to="/products">All products</Link>
            <Link className="block hover:text-white" to="/cart">Cart</Link>
            <Link className="block hover:text-white" to="/dashboard">Wishlist</Link>
            <Link className="block hover:text-white" to="/products?sort=newest">New arrivals</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Company</h3>
          <div className="mt-3 space-y-2 text-sm text-slate-300">
            <span className="block">About</span>
            <span className="block">Shipping</span>
            <span className="block">Returns</span>
            <span className="block">Support</span>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Contact</h3>
          <div className="mt-3 space-y-3 text-sm text-slate-300">
            <p className="flex gap-2"><Mail size={16} /> hello@luxemarket.com</p>
            <p className="flex gap-2"><Phone size={16} /> +1 800 555 0199</p>
            <p className="flex gap-2"><MapPin size={16} /> New York, NY</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs font-semibold text-slate-400">
        LuxeMarket ecommerce frontend. Built for premium retail demos.
      </div>
    </footer>
  );
}
