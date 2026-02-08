export default function Header({ title, subtitle }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm text-slate-400">{subtitle}</p>
        <h2 className="text-3xl font-semibold text-white">{title}</h2>
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-brand-400 hover:text-white">
          Exportar
        </button>
        <button className="rounded-full bg-brand-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-400">
          Nueva acción
        </button>
      </div>
    </div>
  );
}
