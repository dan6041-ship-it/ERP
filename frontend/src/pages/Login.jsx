export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">ERP</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Acceso</h1>
        <p className="mt-2 text-sm text-slate-400">Inicia sesión para gestionar tu negocio.</p>
        <form className="mt-8 space-y-4">
          <div>
            <label className="text-xs text-slate-400">Correo</label>
            <input
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white"
              placeholder="tu@correo.com"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">Contraseña</label>
            <input
              type="password"
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white"
              placeholder="••••••••"
            />
          </div>
          <button className="w-full rounded-xl bg-brand-500 py-3 text-sm font-semibold text-white">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
