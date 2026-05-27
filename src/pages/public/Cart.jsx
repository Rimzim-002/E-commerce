import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import CartSummary from '../../components/cart/CartSummary';
import { useStore } from '../../store/useStore';
import { currency } from '../../utils/formatters';

export default function Cart() {
  const navigate = useNavigate();
  const cart = useStore((state) => state.cart);
  const update = useStore((state) => state.updateCartQuantity);
  const remove = useStore((state) => state.removeFromCart);
  const totals = useStore((state) => state.cartTotals());

  if (!cart.length) return <section className="container-page py-12"><EmptyState title="Your cart is empty" message="Add a few products and return here to complete checkout." actionLabel="Shop products" onAction={() => navigate('/products')} /></section>;

  return (
    <section className="container-page py-8 sm:py-10">
      <div className="mb-8">
        <p className="font-bold text-brand">Checkout ready</p>
        <h1 className="text-3xl font-black text-ink sm:text-4xl">Shopping cart</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="panel flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <img src={item.image} alt={item.name} className="h-28 w-full rounded-lg object-cover sm:w-32" />
              <div className="flex-1">
                <Link to={`/products/${item.id}`} className="font-bold text-ink hover:text-brand">{item.name}</Link>
                <p className="mt-1 text-sm text-slate-500">{item.category}</p>
                <p className="mt-2 font-black">{currency(item.price)}</p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex h-11 items-center rounded-lg border border-slate-300"><button className="px-3" onClick={() => update(item.id, item.quantity - 1)}><Minus size={16} /></button><span className="w-9 text-center font-bold">{item.quantity}</span><button className="px-3" onClick={() => update(item.id, item.quantity + 1)}><Plus size={16} /></button></div>
                <button className="grid h-11 w-11 place-items-center rounded-lg bg-red-50 text-red-600" onClick={() => remove(item.id)}><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
        <CartSummary totals={totals} />
      </div>
    </section>
  );
}
