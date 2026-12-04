/**
 * ABOUT SECTION - "01 / Perfil"
 *
 * Texto de presentación con frases destacadas y tarjetas de estadísticas
 * cuyos números se animan (conteo) al entrar en pantalla.
 */

"use client"

import { useEffect, useState } from "react"
import Reveal, { SectionHeader, useInView } from "@/components/reveal"

const stats = [
  { value: 5, suffix: "+", label: "Años experiencia" },
  { value: 10, suffix: "+", label: "Proyectos completados" },
  { value: 12, suffix: "+", label: "Tecnologías" },
  { value: 100, suffix: "%", label: "Dedicación" },
]

function CountUp({ to, suffix, start }: { to: number; suffix: string; start: boolean }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!start) return
    const duration = 1400
    const t0 = performance.now()
    let frame = 0
    const tick = (t: number) => {
      const p = Math.min((t - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * to))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, to])

  return (
    <>
      {n}
      {suffix}
    </>
  )
}

export default function About() {
  const { ref: statsRef, inView } = useInView<HTMLDivElement>(0.3)

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeader index="01" eyebrow="Perfil" title="Sobre mí" />

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
          {/* Texto */}
          <div className="space-y-5 text-[15px] md:text-base text-slate-200 leading-[1.85]">
            <Reveal direction="left">
              <p>
                Soy <span className="font-bold text-blue-400">DevOps Engineer y desarrolladora web</span> con
                experiencia creando soluciones para operaciones críticas en Cloud y On-Premise.
              </p>
            </Reveal>
            <Reveal direction="left" delay={100}>
              <p>
                En Kyndryl desarrollo interfaces{" "}
                <span className="font-bold text-sky-400">
                  responsive para reservas y gestión de trabajos en datacenter
                </span>
                , trabajando con React, TypeScript y frontend orientado a una experiencia clara y eficiente.
              </p>
            </Reveal>
            <Reveal direction="left" delay={200}>
              <p>
                También construyo{" "}
                <span className="font-bold text-fuchsia-400">
                  automatizaciones, integraciones con APIs y herramientas empresariales
                </span>{" "}
                como IIS, SQL, SAP y Microsoft Teams.
              </p>
            </Reveal>
            <Reveal direction="left" delay={300}>
              <p>
                Mi perfil combina desarrollo frontend, fundamentos de bases de datos y automatización para convertir
                necesidades operativas en productos digitales útiles, mantenibles y escalables.
              </p>
            </Reveal>
            <Reveal direction="left" delay={400}>
              <p className="italic text-slate-400">
                Apasionada por la mejora continua, documentación de buenas prácticas y soluciones innovadoras que
                faciliten el trabajo en equipo.
              </p>
            </Reveal>
          </div>

          {/* Estadísticas */}
          <div ref={statsRef} className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <Reveal key={stat.label} direction="scale" delay={idx * 120}>
                <div className="card-surface p-6 h-full">
                  <div className="text-3xl font-extrabold tracking-tight text-blue-400 mb-2 tabular-nums">
                    <CountUp to={stat.value} suffix={stat.suffix} start={inView} />
                  </div>
                  <div className="text-[13px] text-slate-300">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
