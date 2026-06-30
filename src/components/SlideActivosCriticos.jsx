export default function SlideActivosCriticos() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">Activos Críticos</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Matriz de activos más relevantes</h2>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-xl shadow-cyan-500/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Activo</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Base de datos</h3>
          <p className="mt-3 text-slate-400">Contiene credenciales, información sensible y tablas de negocio.</p>
          <div className="mt-5 space-y-2 text-slate-200">
            <p><span className="font-semibold text-cyan-300">Valor:</span> Muy alto</p>
            <p><span className="font-semibold text-cyan-300">Riesgo:</span> Confidencialidad e integridad</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-xl shadow-emerald-500/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Activo</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Servidor de aplicación</h3>
          <p className="mt-3 text-slate-400">Ejecuta lógica crítica y sirve endpoints expuestos al público.</p>
          <div className="mt-5 space-y-2 text-slate-200">
            <p><span className="font-semibold text-cyan-300">Valor:</span> Alto</p>
            <p><span className="font-semibold text-cyan-300">Riesgo:</span> Disponibilidad y compromiso remoto</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-xl shadow-fuchsia-500/10">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Activo</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Código fuente</h3>
          <p className="mt-3 text-slate-400">Incluye lógica del backend y scripts de despliegue.</p>
          <div className="mt-5 space-y-2 text-slate-200">
            <p><span className="font-semibold text-cyan-300">Valor:</span> Alto</p>
            <p><span className="font-semibold text-cyan-300">Riesgo:</span> Exposición de vulnerabilidades y credenciales</p>
          </div>
        </div>
      </div>
    </section>
  )
}
