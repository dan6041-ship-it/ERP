import Header from "../components/Header";
import SectionCard from "../components/SectionCard";
import { clients } from "../data/mockData";

export default function Clients() {
  return (
    <div className="space-y-8">
      <Header title="Clientes" subtitle="Gestiona tus contactos y su historial." />
      <SectionCard title="Clientes activos" action="Nuevo cliente">
        <div className="grid gap-4 md:grid-cols-2">
          {clients.map((client) => (
            <div key={client.email} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-semibold text-white">{client.name}</p>
                  <p className="text-xs text-slate-400">{client.email}</p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                  {client.status}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-300">Último servicio: {client.lastService}</p>
              <div className="mt-4 flex gap-2">
                <button className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200">Historial</button>
                <button className="rounded-full bg-brand-500 px-3 py-1 text-xs text-white">Editar</button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
