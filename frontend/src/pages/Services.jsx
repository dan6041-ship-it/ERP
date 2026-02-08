import Header from "../components/Header";
import SectionCard from "../components/SectionCard";
import { services } from "../data/mockData";

export default function Services() {
  return (
    <div className="space-y-8">
      <Header title="Servicios" subtitle="Define tus servicios y precios." />
      <SectionCard title="Catálogo" action="Nuevo servicio">
        <div className="space-y-4">
          {services.map((service) => (
            <div key={service.name} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <div>
                <p className="text-base font-semibold text-white">{service.name}</p>
                <p className="text-xs text-slate-400">Duración {service.duration}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-lg text-white">{service.price}</span>
                <button className="rounded-full bg-brand-500 px-3 py-1 text-xs text-white">Editar</button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
