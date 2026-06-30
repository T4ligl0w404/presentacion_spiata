import { useState } from 'react'
import SlidePortada from './components/SlidePortada'
import SlideResumenEjecutivo from './components/SlideResumenEjecutivo'
import SlideActivosCriticos from './components/SlideActivosCriticos'

const slides = [
  { id: 'portada', label: 'Portada', Component: SlidePortada },
  { id: 'resumen', label: 'Resumen Ejecutivo', Component: SlideResumenEjecutivo },
  { id: 'activos', label: 'Activos Críticos', Component: SlideActivosCriticos },
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const CurrentSlide = slides[currentSlide].Component

  function handlePrevious() {
    setCurrentSlide((value) => Math.max(0, value - 1))
  }

  function handleNext() {
    setCurrentSlide((value) => Math.min(slides.length - 1, value + 1))
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-[32px] border border-slate-800 bg-slate-900/90 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.9)] backdrop-blur-sm">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/80">Presentación Auditoría SPIATA</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Unidad 3 · Resultados de Seguridad</h1>
              <p className="mt-3 max-w-2xl text-slate-400">Navega entre hallazgos, activos y controles con un diseño oscuro y corporativo.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300">
              <p className="font-medium text-slate-100">Diapositiva {currentSlide + 1} de {slides.length}</p>
              <p className="mt-1 text-slate-500">{slides[currentSlide].label}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  index === currentSlide
                    ? 'w-16 bg-cyan-400'
                    : 'w-8 bg-slate-700 hover:bg-slate-600'
                }`}
                aria-label={`Ir a ${slide.label}`}
              />
            ))}
          </div>
        </header>

        <main className="grow rounded-[32px] border border-slate-800 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40">
          <CurrentSlide />
        </main>

        <footer className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentSlide === 0}
              className="rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentSlide === slides.length - 1}
              className="rounded-2xl border border-slate-700 bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
          <p className="text-sm text-slate-400">Use los botones para avanzar en la auditoría de manera clara y enfocada.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
