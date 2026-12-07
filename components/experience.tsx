/**
 * EXPERIENCE SECTION
 *
 * Timeline profesional (la línea se "dibuja" al entrar en pantalla) +
 * lista de certificaciones.
 */

"use client"

import { Check } from "lucide-react"
import Reveal, { SectionHeader, useInView } from "@/components/reveal"

const experiences = [
  {
    role: "IT Automation Specialist",
    company: "Kyndryl Perú",
    period: "Jun 2023 – Presente",
    description:
      "Automatización de workflows críticos con Ansible, Python y APIs REST, integrando servicios IIS, SQL, SAP, sistemas de tickets y Microsoft Teams. Actualmente también desarrollo aplicaciones web responsive para reservas y gestión de trabajos en datacenter.",
    technologies: ["React", "TypeScript", "Ansible", "Python", "REST APIs"],
    achievements: [
      "Redujo tareas operativas de 6 horas a 1",
      "Desarrolló interfaces responsive para operaciones de datacenter",
      "Implementó evidencias y notificaciones automáticas",
    ],
  },
  {
    role: "IT Specialist Junior",
    company: "Kyndryl Perú",
    period: "Nov 2022 – May 2023",
    description:
      "Soporte de infraestructura híbrida en Azure y entornos On-Premise, mantenimiento de portales internos y mejora de funcionalidades frontend para sistemas de gestión.",
    technologies: ["Azure", "React", "Firebase", "Linux", "SQL"],
    achievements: ["Mejoró portales web en producción", "Implementó el módulo Plan Anual", "Atendió entornos IaaS, PaaS y SaaS"],
  },
]

const certifications = [
  { name: "AWS AI FastTrack | AI Practitioner", issuer: "AWS", year: "2025 – Actualidad" },
  { name: "MLOps: fundamentos y despliegue", issuer: "Formación especializada", year: "2025" },
  { name: "Node.js: de cero a experto", issuer: "Udemy", year: "2025" },
  { name: "ReactJS", issuer: "Coderhouse", year: "2024" },
]

export default function Experience() {
  const { ref: lineRef, inView: lineVisible } = useInView<HTMLDivElement>(0.05)

  return (
    <section id="experience" className="scroll-mt-16 px-4 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          title="Experiencia & Certificaciones"
          subtitle="Trayectoria profesional y credenciales en tecnologías DevOps y Cloud."
        />

        {/* Historial profesional */}
        <h3 className="sr-only">Historial profesional</h3>
        <div ref={lineRef} className="relative mb-24">
          <div
            aria-hidden
            className={`timeline-line ${lineVisible ? "is-visible" : ""} absolute left-[5px] top-2 bottom-2 w-px bg-slate-800`}
          />

          <ol className="space-y-14">
            {experiences.map((exp, idx) => (
              <Reveal as="li" key={exp.role} delay={idx * 120} className="relative pl-10">
                <span
                  aria-hidden
                  className="absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border-2 border-sky-400 bg-[#050b1a]"
                />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h4 className="text-xl font-semibold tracking-tight text-slate-50">{exp.role}</h4>
                  <span className="text-sm text-slate-400 tabular-nums whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="mt-1 font-medium text-sky-400">{exp.company}</p>
                <p className="mt-4 max-w-[68ch] leading-relaxed text-slate-400">{exp.description}</p>

                <ul className="mt-4 space-y-2 text-[15px] text-slate-300">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-sky-400" aria-hidden />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologías">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Certificaciones */}
        <Reveal>
          <h3 className="mb-6 text-xl font-semibold tracking-tight text-slate-50">Certificaciones</h3>
        </Reveal>
        <ul className="divide-y divide-slate-800 border-y border-slate-800">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <p className="font-medium text-slate-100">{cert.name}</p>
                <p className="mt-1 text-sm text-slate-400">{cert.issuer}</p>
              </div>
              <span className="text-sm text-slate-400 tabular-nums whitespace-nowrap">{cert.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
