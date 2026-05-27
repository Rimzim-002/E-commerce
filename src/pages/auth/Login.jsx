import { yupResolver } from '@hookform/resolvers/yup';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { LockKeyhole, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useForm } from 'react-hook-form';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { loginSchema } from '../../validations/schemas';
import { useStore } from '../../store/useStore';

export default function Login() {
  const login = useStore((state) => state.login);
  const authUser = useStore((state) => state.authUser);
  const navigate = useNavigate();
  const location = useLocation();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(loginSchema), defaultValues: { email: 'user@luxemarket.com', password: 'user123' } });

  const submit = (data) => {
    if (!login(data)) return;
    const loggedInUser = useStore.getState().authUser;
    const redirect = location.state?.from || (loggedInUser?.role === 'admin' ? '/admin' : '/dashboard');
    navigate(redirect, { replace: true });
  };

  if (authUser) {
    return <Navigate to={authUser.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  }

  return (
    <section className="container-page grid min-h-[720px] items-center gap-8 py-10 lg:grid-cols-[1fr_460px]">
      <div className="hidden overflow-hidden rounded-lg bg-ink p-10 text-white shadow-soft lg:block">
        <div className="grid h-14 w-14 place-items-center rounded-lg bg-white/10"><ShoppingBag /></div>
        <p className="mt-8 font-bold text-orange-300">Secure account access</p>
        <h1 className="mt-3 max-w-xl text-5xl font-black leading-tight">Manage orders, wishlists, and premium shopping faster.</h1>
        <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">Sign in as a shopper or admin to test the complete client-ready ecommerce experience.</p>
        <div className="mt-8 grid gap-3">
          {['Persistent cart and wishlist', 'Role-aware admin access', 'Local order history'].map((item) => (
            <span key={item} className="flex items-center gap-3 rounded-lg bg-white/10 p-3 text-sm font-bold"><ShieldCheck size={18} className="text-orange-300" /> {item}</span>
          ))}
        </div>
      </div>
      <form onSubmit={handleSubmit(submit)} className="panel w-full p-6 sm:p-8">
        <div className="mb-6 grid h-12 w-12 place-items-center rounded-lg bg-teal-50 text-brand"><LockKeyhole /></div>
        <h1 className="text-3xl font-black text-ink">Welcome back</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">User: user@luxemarket.com / user123<br />Admin: admin@luxemarket.com / admin123</p>
        <div className="mt-6 space-y-4">
          <Input label="Email" error={errors.email?.message} {...register('email')} />
          <Input label="Password" type="password" error={errors.password?.message} {...register('password')} />
        </div>
        <Button type="submit" className="mt-6 w-full">Login</Button>
        <div className="mt-5 flex justify-between gap-4 text-sm font-semibold">
          <Link to="/register" className="text-brand">Create account</Link>
          <Link to="/forgot-password" className="text-slate-600">Forgot password</Link>
        </div>
      </form>
    </section>
  );
}
