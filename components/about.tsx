/**
 * ABOUT SECTION
 *
 * Texto de presentación y una fila de cifras cuyos números se animan
 * (conteo) al entrar en pantalla.
 */

"use client"

import { useEffect, useState } from "react"
import Reveal, { SectionHeader, useInView } from "@/components/reveal"

const stats = [
  { value: 5, suffix: "+", label: "Años de experiencia" },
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
  const { ref: statsRef, inView } = useInView<HTMLDListElement>(0.3)

  return (
    <section id="about" className="scroll-mt-16 px-4 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Sobre mí" />

        <Reveal className="max-w-[68ch] space-y-5 text-base md:text-lg leading-[1.75] text-slate-400">
          <p>
            Soy <strong className="font-semibold text-slate-100">DevOps Engineer y desarrolladora web</strong> con
            experiencia creando soluciones para operaciones críticas en Cloud y On-Premise.
          </p>
          <p>
            En Kyndryl desarrollo interfaces{" "}
            <strong className="font-semibold text-slate-100">
              responsive para reservas y gestión de trabajos en datacenter
            </strong>
            , trabajando con React, TypeScript y frontend orientado a una experiencia clara y eficiente.
          </p>
          <p>
            También construyo{" "}
            <strong className="font-semibold text-slate-100">
              automatizaciones, integraciones con APIs y herramientas empresariales
            </strong>{" "}
            como IIS, SQL, SAP y Microsoft Teams.
          </p>
          <p>
            Mi perfil combina desarrollo frontend, fundamentos de bases de datos y automatización para convertir
            necesidades operativas en productos digitales útiles, mantenibles y escalables.
          </p>
          <p>
            Apasionada por la mejora continua, documentación de buenas prácticas y soluciones innovadoras que faciliten
            el trabajo en equipo.
          </p>
        </Reveal>

        <dl
          ref={statsRef}
          className="mt-16 grid grid-cols-2 gap-y-10 border-t border-slate-800 pt-10 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className="text-sm text-slate-400">{stat.label}</dt>
              <dd className="order-first mt-1 text-4xl font-semibold tracking-tight text-slate-50 tabular-nums">
                <CountUp to={stat.value} suffix={stat.suffix} start={inView} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
