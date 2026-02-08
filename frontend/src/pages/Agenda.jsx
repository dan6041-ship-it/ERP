import Header from "../components/Header";
import SectionCard from "../components/SectionCard";

const agendaItems = [
  { time: "09:00", title: "Sesión con Lucía", status: "Pendiente" },
  { time: "13:30", title: "Visita técnica", status: "En proceso" },
  { time: "17:00", title: "Revisión de cuentas", status: "Completado" }
];

export default function Agenda() {
  return (
    <div className="space-y-8">
      <Header title="Agenda" subtitle="Planifica tareas y servicios." />
      <SectionCard title="Hoy" action="Nueva tarea">
        <div className="space-y-3">
          {agendaItems.map((item) => (
            <div key={item.title} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div>
                <p className="text-sm text-white">{item.title}</p>
                <p className="text-xs text-slate-400">{item.time}</p>
              </div>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
