import { Link } from 'react-router-dom';
import Button from '../common/Button';
import { currency } from '../../utils/formatters';

export default function CartSummary({ totals, checkout = true }) {
  return (
    <aside className="panel h-fit p-5">
      <h2 className="text-lg font-bold text-ink">Order summary</h2>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between"><span>Subtotal</span><strong>{currency(totals.subtotal)}</strong></div>
        <div className="flex justify-between"><span>Tax</span><strong>{currency(totals.tax)}</strong></div>
        <div className="flex justify-between"><span>Shipping</span><strong>{currency(totals.shipping)}</strong></div>
        <div className="border-t border-slate-200 pt-3 text-base">
          <div className="flex justify-between"><span className="font-bold">Total</span><strong>{currency(totals.total)}</strong></div>
        </div>
      </div>
      {checkout && (
        <Button as={Link} to="/checkout" className="mt-5 w-full">
          Checkout
        </Button>
      )}
    </aside>
  );
}
