export default function SlidePortada() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-cyan-500/20 bg-slate-950/90 p-8 shadow-[0_30px_80px_-40px_rgba(14,165,233,0.5)]">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-400/80">Auditoría de Seguridad</p>
        <h2 className="mt-4 text-4xl font-semibold text-white">Auditoría de Seguridad SPIATA - Unidad 3</h2>
        <p className="mt-3 max-w-2xl text-slate-300">Presentación de resultados y hallazgos clave de la evaluación de seguridad de infraestructura y aplicaciones.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Cobertura</p>
          <p className="mt-4 text-3xl font-bold text-white">3 hallazgos críticos</p>
          <p className="mt-2 text-slate-400">SQLi, XSS e inyección de comandos.</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Activos</p>
          <p className="mt-4 text-3xl font-bold text-white">3 activos principales</p>
          <p className="mt-2 text-slate-400">Base de datos, servidor y código fuente.</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Meta</p>
          <p className="mt-4 text-3xl font-bold text-white">Mitigar riesgo inmediato</p>
          <p className="mt-2 text-slate-400">Enfocar control técnico y respuesta rápida.</p>
        </div>
      </div>
    </section>
  )
}
