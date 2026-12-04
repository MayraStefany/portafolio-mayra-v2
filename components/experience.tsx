/**
 * EXPERIENCE SECTION - "04 / Career path"
 *
 * Timeline profesional (la línea se "dibuja" al entrar en pantalla y los
 * puntos laten) + grid de certificaciones.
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
    <section id="experience" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          index="04"
          eyebrow="Career path"
          title="Experiencia & Certificaciones"
          subtitle="Trayectoria profesional y credenciales en tecnologías DevOps y Cloud."
        />

        {/* Historial profesional */}
        <Reveal>
          <h3 className="text-2xl text-blue-400 mb-10">Historial profesional</h3>
        </Reveal>

        <div ref={lineRef} className="relative mb-12">
          <div
            className={`timeline-line ${lineVisible ? "is-visible" : ""} absolute left-[13px] top-2 bottom-0 w-px bg-gradient-to-b from-blue-500 via-blue-500/60 to-slate-700`}
          />

          <div className="space-y-14">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.role} direction="left" delay={idx * 150} className="relative pl-12">
                {/* Punto del timeline */}
                <span className="absolute left-[6px] top-1.5 flex h-4 w-4 items-center justify-center">
                  <span className="animate-ping-ring absolute inline-flex h-full w-full rounded-full bg-blue-500/50" />
                  <span className="relative h-4 w-4 rounded-full border-2 border-blue-500 bg-[#050b1a] flex items-center justify-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  </span>
                </span>

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                  <h4 className="text-xl text-blue-400">{exp.role}</h4>
                  <span className="font-mono text-xs font-bold text-slate-400 whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="font-bold text-slate-100 mb-1">{exp.company}</p>
                <p className="text-slate-300 leading-[1.85]">{exp.description}</p>

                <p className="text-sm text-blue-400/80 mt-1 mb-2">Tecnologías:</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="text-sm text-slate-300 space-y-1">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certificaciones */}
        <Reveal>
          <h3 className="text-2xl text-blue-400 mb-8">Certificaciones</h3>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.name} direction="scale" delay={idx * 100}>
              <div className="card-surface p-6 h-full">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-slate-100 text-[17px] mb-2">{cert.name}</p>
                    <p className="text-sm text-blue-400">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400 whitespace-nowrap">{cert.year}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
