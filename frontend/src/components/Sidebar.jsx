import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Clientes", path: "/clientes" },
  { label: "Servicios", path: "/servicios" },
  { label: "Ingresos y gastos", path: "/finanzas" },
  { label: "Agenda", path: "/agenda" },
  { label: "Reportes", path: "/reportes" },
  { label: "Configuración", path: "/configuracion" }
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-slate-950 px-6 py-8">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">ERP</p>
        <h1 className="text-2xl font-semibold text-white">Freelancer Hub</h1>
      </div>
      <nav className="flex flex-1 flex-col gap-2 text-sm">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `rounded-xl px-4 py-3 transition ${
                isActive
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-400 hover:bg-slate-900/60 hover:text-white"
              }`
            }
          >
            <span className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-brand-400" />
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>
      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-xs text-slate-400">
        <p className="font-medium text-white">Plan Freelancer</p>
        <p className="mt-1">15 días gratis • Sin tarjeta</p>
      </div>
    </aside>
  );
}
