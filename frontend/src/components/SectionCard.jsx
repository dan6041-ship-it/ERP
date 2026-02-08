export default function SectionCard({ title, children, action }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {action && (
          <button className="text-xs font-medium text-brand-300 hover:text-brand-200">{action}</button>
        )}
      </div>
      {children}
    </section>
  );
}
