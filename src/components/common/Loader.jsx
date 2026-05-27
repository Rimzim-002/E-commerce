export default function Loader({ label = 'Loading' }) {
  return (
    <div className="grid min-h-52 place-items-center">
      <div className="flex flex-col items-center gap-3">
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-brand" />
        <span className="text-sm font-medium text-slate-500">{label}</span>
      </div>
    </div>
  );
}
