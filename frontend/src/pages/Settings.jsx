import Header from "../components/Header";
import SectionCard from "../components/SectionCard";

export default function Settings() {
  return (
    <div className="space-y-8">
      <Header title="Configuración" subtitle="Personaliza tu negocio y preferencias." />
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Perfil del negocio" action="Guardar">
          <div className="space-y-3 text-sm text-slate-300">
            <div>
              <p className="text-xs text-slate-500">Nombre del negocio</p>
              <p className="text-white">Studio Andrea</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Moneda</p>
              <p className="text-white">USD</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Categorías personalizadas</p>
              <p className="text-white">Diseño, mantenimiento, consultoría</p>
            </div>
          </div>
        </SectionCard>
        <SectionCard title="Preferencias" action="Editar">
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Notificaciones por email habilitadas</li>
            <li>Resumen semanal los lunes</li>
            <li>Recordatorios 24h antes</li>
          </ul>
        </SectionCard>
      </div>
    </div>
  );
}
