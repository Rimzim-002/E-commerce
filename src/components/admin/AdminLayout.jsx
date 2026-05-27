import { BarChart3, Boxes, LayoutDashboard, ShoppingCart, Users } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import Navbar from '../layout/Navbar';

const links = [
  { to: '/admin', label: 'Overview', icon: BarChart3 },
  { to: '/admin/products', label: 'Products', icon: Boxes },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/users', label: 'Users', icon: Users },
];

export default function AdminLayout() {
  return (
    <>
      <Navbar />
      <div className="container-page grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
        <aside className="panel h-fit overflow-hidden p-3 lg:sticky lg:top-28">
          <div className="mb-3 rounded-lg bg-ink p-5 text-white">
            <LayoutDashboard className="text-orange-300" />
            <h2 className="mt-3 text-lg font-black">Admin Studio</h2>
            <p className="mt-1 text-xs leading-5 text-slate-300">Manage catalog, orders, customers, and revenue signals.</p>
          </div>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/admin'} className={({ isActive }) => `mb-1 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${isActive ? 'bg-ink text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </aside>
        <Outlet />
      </div>
    </>
  );
}
