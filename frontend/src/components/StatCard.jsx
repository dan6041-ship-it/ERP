export default function StatCard({ title, value, trend }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
      <p className="text-sm text-slate-400">{title}</p>
      <div className="mt-4 flex items-end justify-between">
        <span className="text-2xl font-semibold text-white">{value}</span>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-emerald-300">{trend}</span>
      </div>
    </div>
  );
}
