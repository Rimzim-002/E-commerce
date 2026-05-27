import { yupResolver } from '@hookform/resolvers/yup';
import { CreditCard, Landmark, Wallet } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import CartSummary from '../../components/cart/CartSummary';
import { checkoutSchema } from '../../validations/schemas';
import { useStore } from '../../store/useStore';

export default function Checkout() {
  const [payment, setPayment] = useState('Card');
  const navigate = useNavigate();
  const cart = useStore((state) => state.cart);
  const authUser = useStore((state) => state.authUser);
  const totals = useStore((state) => state.cartTotals());
  const placeOrder = useStore((state) => state.placeOrder);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(checkoutSchema), defaultValues: { name: authUser?.name || '', email: authUser?.email || '', phone: authUser?.phone || '', country: 'India' } });

  const submit = (data) => {
    const id = placeOrder(data, payment);
    if (id) navigate(`/order-success?orderId=${id}`);
  };

  if (!cart.length) return <section className="container-page py-12"><div className="panel p-8 text-center"><h1 className="text-2xl font-black">Your cart is empty</h1><Button className="mt-5" onClick={() => navigate('/products')}>Shop products</Button></div></section>;

  return (
    <section className="container-page py-8 sm:py-10">
      <div className="mb-8">
        <p className="font-bold text-brand">Secure checkout</p>
        <h1 className="text-3xl font-black text-ink sm:text-4xl">Checkout</h1>
      </div>
      <form onSubmit={handleSubmit(submit)} className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="panel p-5 sm:p-6">
            <h2 className="mb-5 text-xl font-black">Shipping address</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Full name" error={errors.name?.message} {...register('name')} />
              <Input label="Email" error={errors.email?.message} {...register('email')} />
              <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
              <Input label="City" error={errors.city?.message} {...register('city')} />
              <Input label="Country" error={errors.country?.message} {...register('country')} />
              <Input label="Postal code" error={errors.postalCode?.message} {...register('postalCode')} />
              <label className="md:col-span-2"><span className="label">Address</span><textarea className="input min-h-28" {...register('address')} />{errors.address && <span className="mt-1 block text-xs font-medium text-red-600">{errors.address.message}</span>}</label>
            </div>
          </div>
          <div className="panel p-5 sm:p-6">
            <h2 className="mb-5 text-xl font-black">Payment method</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {[['Card', CreditCard], ['UPI Wallet', Wallet], ['Bank Transfer', Landmark]].map(([name, Icon]) => (
                <button type="button" key={name} onClick={() => setPayment(name)} className={`rounded-lg border p-4 text-left font-bold transition ${payment === name ? 'border-brand bg-teal-50 text-brand' : 'border-slate-200 bg-white text-slate-700'}`}><Icon className="mb-3" size={22} />{name}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <CartSummary totals={totals} checkout={false} />
          <Button type="submit" className="mt-4 w-full" disabled={isSubmitting}>Place order</Button>
        </div>
      </form>
    </section>
  );
}
