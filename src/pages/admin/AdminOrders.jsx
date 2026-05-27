import { Eye } from 'lucide-react';
import { useState } from 'react';
import Modal from '../../components/common/Modal';
import { ORDER_STATUSES } from '../../constants/app';
import { useStore } from '../../store/useStore';
import { currency } from '../../utils/formatters';

export default function AdminOrders() {
  const orders = useStore((state) => state.orders);
  const updateOrderStatus = useStore((state) => state.updateOrderStatus);
  const [selected, setSelected] = useState(null);

  return (
    <section>
      <div className="mb-6"><p className="font-bold text-brand">Operations</p><h1 className="text-3xl font-black text-ink sm:text-4xl">Order management</h1></div>
      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4">Order ID</th><th>Date</th><th>Customer</th><th>Total</th><th>Status</th><th className="text-right pr-4">Details</th></tr></thead>
            <tbody>{orders.map((order) => <tr key={order.id} className="border-t border-slate-100">
              <td className="p-4 font-bold">{order.id}</td><td>{order.createdAt}</td><td>{order.shipping?.name || 'Customer'}</td><td className="font-bold">{currency(order.total)}</td>
              <td><select className="rounded-lg border border-slate-300 px-3 py-2 font-semibold" value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)}>{ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td>
              <td className="pr-4 text-right"><button onClick={() => setSelected(order)} className="rounded-lg bg-slate-100 p-2"><Eye size={17} /></button></td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
      <Modal open={Boolean(selected)} title={`Order ${selected?.id}`} onClose={() => setSelected(null)}>
        {selected && <div className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3"><div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-bold text-slate-500">Status</p><p className="font-black">{selected.status}</p></div><div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-bold text-slate-500">Payment</p><p className="font-black">{selected.paymentMethod || 'Card'}</p></div><div className="rounded-lg bg-slate-50 p-4"><p className="text-xs font-bold text-slate-500">Total</p><p className="font-black">{currency(selected.total)}</p></div></div>
          <div><h3 className="mb-3 font-black">Items</h3>{selected.items.map((item) => <div key={item.productId} className="mb-3 flex items-center gap-3 rounded-lg border border-slate-200 p-3"><img src={item.image} alt="" className="h-14 w-14 rounded-lg object-cover" /><div className="flex-1"><p className="font-bold">{item.name}</p><p className="text-sm text-slate-500">Qty {item.quantity}</p></div><strong>{currency(item.price * item.quantity)}</strong></div>)}</div>
          <div><h3 className="mb-2 font-black">Shipping</h3><p className="text-sm leading-6 text-slate-600">{selected.shipping?.name}<br />{selected.shipping?.address}<br />{selected.shipping?.city}, {selected.shipping?.country}</p></div>
        </div>}
      </Modal>
    </section>
  );
}
