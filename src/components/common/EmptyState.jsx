import { PackageSearch } from 'lucide-react';
import Button from './Button';

export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <div className="panel grid place-items-center px-6 py-14 text-center">
      <PackageSearch className="mb-4 text-slate-400" size={44} />
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-500">{message}</p>
      {actionLabel && (
        <Button className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
