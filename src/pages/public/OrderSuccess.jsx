import { CheckCircle2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from '../../components/common/Button';

export default function OrderSuccess() {
  const [params] = useSearchParams();
  const orderId = params.get('orderId');
  return (
    <section className="container-page grid min-h-[520px] place-items-center py-12">
      <div className="panel max-w-xl p-8 text-center">
        <CheckCircle2 className="mx-auto text-brand" size={64} />
        <h1 className="mt-5 text-3xl font-black text-ink">Order placed successfully</h1>
        <p className="mt-3 text-slate-600">Your order ID is <strong>{orderId}</strong>. You can track it from your dashboard.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button as={Link} to="/products" variant="secondary">Continue shopping</Button>
          <Button as={Link} to="/dashboard">View orders</Button>
        </div>
      </div>
    </section>
  );
}
