const chartBars = [60, 80, 40, 95, 70, 50, 85];

export default function ChartCard() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Ingresos vs gastos</h3>
        <span className="text-xs text-slate-400">Últimos 7 días</span>
      </div>
      <div className="mt-6 flex items-end gap-3">
        {chartBars.map((value, index) => (
          <div key={value + index} className="flex flex-1 flex-col gap-2">
            <div
              className="rounded-full bg-brand-500/70"
              style={{ height: `${value}%` }}
            />
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-400">Comparativo automático entre ingresos y gastos.</p>
    </div>
  );
}
