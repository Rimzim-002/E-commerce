export default function StatCard({ label, value, icon: Icon, tone = 'bg-teal-50 text-brand' }) {
  return (
    <div className="panel flex items-center justify-between p-5 transition hover:-translate-y-1 hover:shadow-lg">
      <div>
        <p className="text-sm font-bold text-slate-500">{label}</p>
        <p className="mt-2 text-3xl font-black text-ink">{value}</p>
      </div>
      <div className={`grid h-14 w-14 place-items-center rounded-lg ${tone}`}><Icon size={24} /></div>
    </div>
  );
}
