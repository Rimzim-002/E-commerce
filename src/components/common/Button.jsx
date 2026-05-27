export default function Button({ children, variant = 'primary', className = '', type = 'button', as: Component = 'button', ...props }) {
  const variants = {
    primary: 'bg-ink text-white shadow-sm hover:-translate-y-0.5 hover:bg-slate-700 hover:shadow-lg',
    secondary: 'bg-white text-ink border border-slate-300 shadow-sm hover:-translate-y-0.5 hover:border-ink hover:shadow-md',
    accent: 'bg-coral text-white shadow-sm hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  const componentProps = Component === 'button' ? { type } : {};

  return (
    <Component
      {...componentProps}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
