import { X } from 'lucide-react';
import Button from './Button';

export default function Modal({ open, title, children, onClose, size = 'max-w-2xl' }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-6">
      <div className={`max-h-[90vh] w-full overflow-auto rounded-lg bg-white shadow-2xl ${size}`}>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 className="text-lg font-bold text-ink">{title}</h3>
          <Button variant="ghost" className="h-10 w-10 px-0" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </Button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
