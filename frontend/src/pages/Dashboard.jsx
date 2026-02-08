import Header from "../components/Header";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import SectionCard from "../components/SectionCard";
import { clients, kpiCards, quickActions, reports, tasks } from "../data/mockData";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <Header title="Resumen general" subtitle="Bienvenido, Andrea. Aquí está tu negocio hoy." />
      <div className="grid gap-4 lg:grid-cols-5">
        {kpiCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <ChartCard />
        <SectionCard title="Accesos rápidos" action="Configurar">
          <div className="space-y-3">
            {quickActions.map((action) => (
              <div key={action.title} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-sm font-semibold text-white">{action.title}</p>
                <p className="text-xs text-slate-400">{action.description}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="Clientes recientes" action="Ver todos">
          <div className="space-y-3">
            {clients.map((client) => (
              <div key={client.name} className="rounded-xl bg-slate-950/60 p-3">
                <p className="text-sm font-semibold text-white">{client.name}</p>
                <p className="text-xs text-slate-400">{client.lastService} • {client.status}</p>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Tareas" action="Ver agenda">
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.title} className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="text-sm text-white">{task.title}</p>
                <p className="text-xs text-slate-400">{task.status} • {task.date}</p>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Highlights" action="Ver reportes">
          <div className="space-y-4">
            {reports.map((item) => (
              <div key={item.label} className="rounded-xl bg-slate-950/60 p-3">
                <p className="text-xs uppercase text-slate-500">{item.label}</p>
                <p className="text-lg font-semibold text-white">{item.value}</p>
                <p className="text-xs text-emerald-300">{item.change}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
