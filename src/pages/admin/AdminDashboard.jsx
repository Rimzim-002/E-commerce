import { Boxes, DollarSign, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import StatCard from '../../components/admin/StatCard';
import { useStore } from '../../store/useStore';
import { currency } from '../../utils/formatters';

export default function AdminDashboard() {
  const products = useStore((state) => state.products);
  const orders = useStore((state) => state.orders);
  const users = useStore((state) => state.users);
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const chartData = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => ({ status, orders: orders.filter((order) => order.status === status).length }));

  return (
    <section>
      <div className="mb-8 flex flex-col gap-4 rounded-lg bg-white p-6 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div><p className="eyebrow">Admin</p><h1 className="section-title">Store overview</h1><p className="mt-2 text-sm text-slate-500">Real-time local metrics for the storefront demo.</p></div>
        <div className="flex items-center gap-3 rounded-lg bg-teal-50 px-4 py-3 text-sm font-bold text-brand"><TrendingUp size={18} /> Revenue trend healthy</div>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total products" value={products.length} icon={Boxes} />
        <StatCard label="Total orders" value={orders.length} icon={ShoppingCart} tone="bg-orange-50 text-coral" />
        <StatCard label="Total users" value={users.length} icon={Users} tone="bg-sky-50 text-sky-700" />
        <StatCard label="Total revenue" value={currency(revenue)} icon={DollarSign} tone="bg-emerald-50 text-emerald-700" />
      </div>
      <div className="panel mt-6 p-5 sm:p-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-black">Orders by status</h2>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">Local mock data</span>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="status" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="orders" fill="#0f766e" radius={[6, 6, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
