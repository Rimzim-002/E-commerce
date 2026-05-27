import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

export default function ForgotPassword() {
  return (
    <section className="container-page grid min-h-[620px] place-items-center py-10">
      <form onSubmit={(e) => { e.preventDefault(); toast.success('Password reset link sent'); }} className="panel w-full max-w-md p-7">
        <h1 className="text-3xl font-black text-ink">Reset password</h1>
        <p className="mt-2 text-sm text-slate-500">Enter your email and we will send a fake reset link for this demo.</p>
        <Input className="mt-6" label="Email" type="email" required />
        <Button type="submit" className="mt-6 w-full">Send reset link</Button>
        <Link to="/login" className="mt-5 block text-center text-sm font-bold text-brand">Back to login</Link>
      </form>
    </section>
  );
}
