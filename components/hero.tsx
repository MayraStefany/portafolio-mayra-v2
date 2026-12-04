/**
 * HERO SECTION
 *
 * Presentación principal: badge, saludo, titular con gradiente animado,
 * descripción y llamadas a la acción. Cada línea entra en cascada
 * (animate-fade-up) y el fondo tiene un brillo radial que "respira".
 */

"use client"

import { ArrowDown, ArrowUpRight, Zap } from "lucide-react"

const step = (i: number) => ({ animationDelay: `${150 + i * 140}ms` })

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-24 overflow-hidden"
    >
      {/* Brillo de fondo */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="animate-glow absolute left-1/2 top-[-10%] h-[620px] w-[900px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.28),transparent_65%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="animate-fade-up mb-8 inline-flex" style={step(0)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-950/40 px-4 py-2 font-mono text-xs font-bold text-sky-300 shadow-[0_0_24px_-8px_rgba(56,189,248,0.6)]">
            <Zap className="w-3.5 h-3.5" />
            DevOps Engineer · Frontend Developer
          </span>
        </div>

        {/* Saludo */}
        <p
          className="animate-fade-up text-5xl md:text-7xl font-light tracking-tighter leading-none text-slate-100"
          style={step(1)}
        >
          Hi, I&apos;m <span className="text-sky-400">Mayra Torres</span>
        </p>

        {/* Titular */}
        <h1 className="mt-3 text-6xl md:text-8xl font-black tracking-[-0.06em] leading-[0.92]">
          <span className="animate-fade-up hero-gradient hero-l1 inline-block pb-1" style={step(2)}>
            Construyo sistemas
          </span>
          <br />
          <span className="animate-fade-up hero-gradient hero-l2 inline-block pb-1" style={step(3)}>
            que
          </span>
          <br />
          <span className="animate-fade-up hero-gradient hero-l3 inline-block pb-2" style={step(4)}>
            mueven ideas.
          </span>
        </h1>

        {/* Descripción */}
        <p
          className="animate-fade-up mt-8 text-base text-slate-300 max-w-[660px] mx-auto leading-relaxed"
          style={step(5)}
        >
          Construyo productos digitales con React, TypeScript, automatización e IA para resolver problemas reales de
          operaciones, infraestructura y experiencia de usuario.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up mt-9 flex flex-col sm:flex-row gap-4 justify-center" style={step(6)}>
          <button
            onClick={() => scrollTo("projects")}
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-3.5 font-bold text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.8)] transition-all duration-300 hover:bg-blue-400 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px_rgba(59,130,246,0.9)] active:scale-95"
          >
            Ver mis proyectos
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="group inline-flex items-center justify-center gap-2 rounded-lg border border-blue-400/70 px-6 py-3.5 font-bold text-slate-100 transition-all duration-300 hover:bg-blue-500/10 hover:border-sky-300 hover:-translate-y-0.5 active:scale-95"
          >
            Hablemos
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Indicador de scroll */}
        <button
          onClick={() => scrollTo("about")}
          aria-label="Ir a Sobre mí"
          className="animate-fade-up mt-16 inline-flex text-blue-400 hover:text-sky-300 transition-colors"
          style={step(7)}
        >
          <ArrowDown className="w-5 h-5 animate-float-soft" />
        </button>
      </div>
    </section>
  )
}
