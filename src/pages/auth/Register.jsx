import { yupResolver } from '@hookform/resolvers/yup';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BadgeCheck, UserPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { registerSchema } from '../../validations/schemas';
import { useStore } from '../../store/useStore';

export default function Register() {
  const create = useStore((state) => state.register);
  const authUser = useStore((state) => state.authUser);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(registerSchema) });
  const submit = (data) => create(data) && navigate('/dashboard');

  if (authUser) {
    return <Navigate to={authUser.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }

  return (
    <section className="container-page grid min-h-[720px] items-center gap-8 py-10 lg:grid-cols-[460px_1fr]">
      <form onSubmit={handleSubmit(submit)} className="panel w-full p-6 sm:p-8">
        <div className="mb-6 grid h-12 w-12 place-items-center rounded-lg bg-teal-50 text-brand"><UserPlus /></div>
        <h1 className="text-3xl font-black text-ink">Create account</h1>
        <p className="mt-2 text-sm text-slate-500">Register a shopper account and continue directly into your dashboard.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Input label="Name" error={errors.name?.message} {...register('name')} />
          <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
          <Input label="Email" className="md:col-span-2" error={errors.email?.message} {...register('email')} />
          <Input label="Password" type="password" className="md:col-span-2" error={errors.password?.message} {...register('password')} />
        </div>
        <Button type="submit" className="mt-6 w-full">Register</Button>
        <p className="mt-5 text-center text-sm text-slate-600">Already have an account? <Link className="font-bold text-brand" to="/login">Login</Link></p>
      </form>
      <div className="hidden rounded-lg bg-white p-10 shadow-soft lg:block">
        <p className="font-bold text-brand">Join LuxeMarket</p>
        <h2 className="mt-3 max-w-xl text-5xl font-black leading-tight text-ink">A polished account flow for repeat shoppers.</h2>
        <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">Saved wishlist items, local order history, and a persistent shopping cart make the frontend feel like a real storefront.</p>
        <div className="mt-8 grid gap-3">
          {['Fast checkout profile', 'Wishlist across sessions', 'Order tracking dashboard'].map((item) => (
            <span key={item} className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 text-sm font-bold text-slate-700"><BadgeCheck size={18} className="text-brand" /> {item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
