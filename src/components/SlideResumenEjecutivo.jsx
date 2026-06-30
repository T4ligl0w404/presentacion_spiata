export default function SlideResumenEjecutivo() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">Resumen Ejecutivo</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Estado general de seguridad</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Evaluación</p>
          <ul className="mt-4 space-y-3 text-slate-200">
            <li>La postura actual muestra brechas técnicas en validación de entradas y control de comandos.</li>
            <li>Activos críticos con exposición directa a datos y lógica de negocio.</li>
            <li>Requiere atención priorizada en SQLi, XSS y ejecución remota de comandos.</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Hallazgos clave</p>
          <ul className="mt-4 space-y-3 text-slate-200">
            <li>SQLi con impacto directo en la confidencialidad e integridad de la base de datos.</li>
            <li>XSS con riesgo de robo de sesión y manipulación del usuario.</li>
            <li>Inyección de comandos con capacidad de comprometer el servidor.</li>
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-cyan-500/20 bg-slate-950/90 p-6 text-slate-100">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Prioridad</p>
        <div className="mt-4 flex flex-col gap-3 text-white sm:flex-row sm:items-center sm:justify-between">
          <span className="rounded-2xl bg-slate-800 px-4 py-3 font-semibold text-cyan-300">Riesgo general: Alto</span>
          <span className="rounded-2xl bg-slate-800 px-4 py-3 font-semibold text-emerald-300">Acción inmediata: Harden inputs y usar consultas preparadas</span>
        </div>
      </div>
    </section>
  )
}
