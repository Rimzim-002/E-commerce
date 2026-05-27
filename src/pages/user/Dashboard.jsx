import { MapPin, Package, User, Heart } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import EmptyState from '../../components/common/EmptyState';
import { useStore } from '../../store/useStore';
import { currency } from '../../utils/formatters';

export default function Dashboard() {
  const authUser = useStore((state) => state.authUser);
  const orders = useStore((state) => state.orders.filter((order) => order.userId === authUser?.id));
  const wishlist = useStore((state) => state.wishlist);

  return (
    <section className="container-page py-8 sm:py-10">
      <div className="mb-8">
        <p className="font-bold text-brand">Account center</p>
        <h1 className="text-3xl font-black text-ink sm:text-4xl">My dashboard</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="panel p-6"><User className="text-brand" /><h2 className="mt-4 text-xl font-black">Profile information</h2><p className="mt-3 font-bold">{authUser.name}</p><p className="text-sm text-slate-500">{authUser.email}</p><p className="text-sm text-slate-500">{authUser.phone}</p></div>
        <div className="panel p-6"><Package className="text-brand" /><h2 className="mt-4 text-xl font-black">My orders</h2><p className="mt-3 text-3xl font-black">{orders.length}</p><p className="text-sm text-slate-500">Active and completed purchases</p></div>
        <div className="panel p-6"><MapPin className="text-brand" /><h2 className="mt-4 text-xl font-black">Saved addresses</h2><p className="mt-3 text-sm text-slate-500">Aarav Heights, Mumbai, India</p><p className="mt-1 text-sm text-slate-500">Work studio, Bengaluru, India</p></div>
      </div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="panel overflow-hidden">
          <div className="border-b border-slate-200 p-5"><h2 className="text-xl font-black">Recent orders</h2></div>
          <div className="overflow-x-auto">
            {orders.length ? <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead>
              <tbody>{orders.map((order) => <tr key={order.id} className="border-t border-slate-100"><td className="p-4 font-bold">{order.id}</td><td>{order.createdAt}</td><td><span className="rounded-full bg-teal-50 px-3 py-1 font-bold text-brand">{order.status}</span></td><td className="font-bold">{currency(order.total)}</td></tr>)}</tbody>
            </table> : <div className="p-6 text-sm text-slate-500">Orders placed from checkout will appear here.</div>}
          </div>
        </div>
        <div>
          <div className="mb-4 flex items-center gap-2"><Heart className="text-red-500" /><h2 className="text-xl font-black">Wishlist</h2></div>
          {wishlist.length ? <div className="grid gap-5 sm:grid-cols-2">{wishlist.slice(0, 2).map((p) => <ProductCard key={p.id} product={p} />)}</div> : <EmptyState title="No wishlist items" message="Save products you like and they will appear here." />}
        </div>
      </div>
    </section>
  );
}
