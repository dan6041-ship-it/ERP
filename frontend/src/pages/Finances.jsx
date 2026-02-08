import Header from "../components/Header";
import SectionCard from "../components/SectionCard";

const incomes = [
  { label: "Factura #1032", amount: "$420", date: "10 Oct" },
  { label: "Servicio express", amount: "$120", date: "12 Oct" }
];

const expenses = [
  { label: "Herramientas", amount: "$80", date: "09 Oct" },
  { label: "Publicidad", amount: "$45", date: "11 Oct" }
];

export default function Finances() {
  return (
    <div className="space-y-8">
      <Header title="Ingresos y gastos" subtitle="Controla tu flujo de caja." />
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Ingresos" action="Registrar ingreso">
          <div className="space-y-3">
            {incomes.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl bg-slate-950/60 p-3">
                <div>
                  <p className="text-sm text-white">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.date}</p>
                </div>
                <span className="text-sm text-emerald-300">{item.amount}</span>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Gastos" action="Registrar gasto">
          <div className="space-y-3">
            {expenses.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl bg-slate-950/60 p-3">
                <div>
                  <p className="text-sm text-white">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.date}</p>
                </div>
                <span className="text-sm text-rose-300">{item.amount}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
