import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[560px] place-items-center py-12">
      <div className="panel max-w-xl p-8 text-center">
        <p className="font-bold text-brand">404</p>
        <h1 className="mt-2 text-3xl font-black text-ink">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">The page you are looking for does not exist or may have moved.</p>
        <Button as={Link} to="/" className="mt-6">Back to home</Button>
      </div>
    </section>
  );
}
