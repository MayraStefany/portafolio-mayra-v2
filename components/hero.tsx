/**
 * HERO SECTION
 *
 * Presentación principal: rol, nombre, titular, descripción y llamadas a la
 * acción. Cada bloque entra en cascada (animate-fade-up).
 */

"use client"

import { ArrowRight } from "lucide-react"

const step = (i: number) => ({ animationDelay: `${100 + i * 120}ms` })

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden px-4 py-24"
    >
      {/* Luz de fondo, estática y sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.18),transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <p className="animate-fade-up text-sm font-medium text-sky-400" style={step(0)}>
          DevOps Engineer · Frontend Developer
        </p>

        <p className="animate-fade-up mt-6 text-xl md:text-2xl text-slate-300" style={step(1)}>
          Hi, I&apos;m <span className="font-semibold text-slate-50">Mayra Torres</span>
        </p>

        <h1
          className="animate-fade-up mt-3 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.035em] text-slate-50 sm:text-6xl md:text-7xl"
          style={step(2)}
        >
          Construyo sistemas que <span className="text-sky-400">mueven ideas.</span>
        </h1>

        <p
          className="animate-fade-up mt-8 max-w-[60ch] text-base md:text-lg leading-relaxed text-slate-400"
          style={step(3)}
        >
          Construyo productos digitales con React, TypeScript, automatización e IA para resolver problemas reales de
          operaciones, infraestructura y experiencia de usuario.
        </p>

        <div className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={step(4)}>
          <button
            onClick={() => scrollTo("projects")}
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition-colors duration-200 hover:bg-sky-300"
          >
            Ver mis proyectos
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition-colors duration-200 hover:border-slate-500 hover:bg-slate-900"
          >
            Hablemos
          </button>
        </div>
      </div>
    </section>
  )
}
