/**
 * PROJECTS SECTION - "03 / Selected work"
 *
 * Tarjetas que giran en 3D: al hacer clic se muestra el resumen del proyecto
 * (descripción + impacto + tecnologías). Solo una tarjeta puede estar
 * volteada a la vez: al abrir otra, la anterior vuelve a su frente.
 *
 * - Filtros por categoría (las tarjetas re-animan y se cierran al cambiar)
 * - Zoom suave de la imagen y elevación de la tarjeta en hover
 *
 * Imágenes en /public/projects.
 */

"use client"

import { useState } from "react"
import { ArrowUpRight, Zap } from "lucide-react"
import Reveal, { SectionHeader } from "@/components/reveal"

type Category = "frontend" | "fullstack" | "automation"

const projects: {
  title: string
  description: string
  impact: string
  tags: string[]
  categories: Category[]
  status: string
  image: string
}[] = [
  {
    title: "ReservaFlow · Service Intelligence",
    description:
      "Una plataforma para organizar reservas y trabajos de servicio. La IA analiza urgencia, repetición e impacto para ayudar al equipo a decidir qué atender primero.",
    impact: "Convierte solicitudes operativas en prioridades accionables",
    tags: ["React", "TypeScript", "AI prioritization", "REST APIs", "Database"],
    categories: ["fullstack", "frontend"],
    status: "En progreso",
    image: "/projects/reservaflow.webp",
  },
  {
    title: "BookMood · Tu próxima historia",
    description:
      "Un organizador de libros que conversa contigo, entiende cómo te sientes y recomienda una lectura explicando de forma cercana por qué puede acompañarte hoy.",
    impact: "Personaliza el hábito de lectura con IA conversacional",
    tags: ["React", "TypeScript", "AI chat", "Responsive UI"],
    categories: ["frontend"],
    status: "En progreso",
    image: "/projects/bookmood.webp",
  },
  {
    title: "Cloud Village · Learn by playing",
    description:
      "Un juego educativo en un mundo de cabañas y tecnología. Cada misión convierte conceptos de Linux, Cloud y programación en una historia fácil de seguir.",
    impact: "Hace accesibles conceptos técnicos mediante narrativa",
    tags: ["Game design", "Linux", "Cloud basics", "Gemini"],
    categories: ["frontend"],
    status: "Concepto",
    image: "/projects/cloud-village.webp",
  },
  {
    title: "Automatización de infraestructura empresarial",
    description:
      "Workflows que conectan infraestructura, APIs y sistemas empresariales para automatizar snapshots, servicios IIS, SQL y SAP con evidencias y estados actualizados.",
    impact: "Redujo una tarea de 6 horas a 1 hora",
    tags: ["Ansible", "Python", "REST APIs", "Azure"],
    categories: ["automation"],
    status: "Completado",
    image: "/projects/automation.webp",
  },
]

const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "frontend", label: "Frontend" },
  { id: "fullstack", label: "Full-stack" },
  { id: "automation", label: "Automation" },
]

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="tech-chip">
          {tag}
        </span>
      ))}
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<"all" | Category>("all")
  const [flipped, setFlipped] = useState<string | null>(null)
  const visible = selected === "all" ? projects : projects.filter((p) => p.categories.includes(selected))

  const changeFilter = (id: "all" | Category) => {
    setSelected(id)
    setFlipped(null)
  }

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          index="03"
          eyebrow="Selected work"
          title="Proyectos destacados"
          subtitle="Proyectos personales donde desarrollo código, exploro IA y diseño soluciones escalables desde el frontend hasta la automatización."
        />

        {/* Filtros */}
        <Reveal delay={250}>
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => changeFilter(f.id)}
                className={`rounded-full px-5 py-3 font-bold transition-all duration-300 active:scale-95 ${
                  selected === f.id
                    ? "bg-blue-500 text-white shadow-[0_8px_24px_-8px_rgba(59,130,246,0.9)]"
                    : "bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:-translate-y-0.5"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid: key = filtro para relanzar la animación al cambiar */}
        <div key={selected} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visible.map((project, idx) => {
            const isFlipped = flipped === project.title
            const toggle = () => setFlipped(isFlipped ? null : project.title)

            return (
              <Reveal key={project.title} delay={idx * 120} className="h-full">
                <div className="flip-scene h-full">
                  <div
                    className={`flip-card relative h-full ${isFlipped ? "is-flipped" : ""}`}
                    onClick={toggle}
                  >
                    {/* ---------- Frente ---------- */}
                    <article
                      className="flip-face card-surface group overflow-hidden h-full flex flex-col cursor-pointer"
                      aria-hidden={isFlipped}
                    >
                      <div className="relative h-48 overflow-hidden border-b border-slate-700/60">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1730]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>

                      <div className="p-7 flex flex-col flex-1">
                        <div className="flex items-start justify-between gap-3 mb-5">
                          <h3 className="text-lg md:text-xl tracking-tight text-slate-100">{project.title}</h3>
                          <span className="shrink-0 rounded-full bg-blue-900/70 border border-blue-700/50 px-3 py-1 text-[11px] font-bold text-blue-300">
                            {project.status}
                          </span>
                        </div>

                        <p className="text-[15px] text-slate-300 leading-[1.85]">{project.description}</p>

                        <div className="mt-2">
                          <Tags tags={project.tags} />
                        </div>

                        <button
                          type="button"
                          tabIndex={isFlipped ? -1 : 0}
                          aria-expanded={isFlipped}
                          onClick={(e) => {
                            e.stopPropagation()
                            toggle()
                          }}
                          className="mt-6 inline-flex items-center gap-1.5 self-start font-mono text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors"
                        >
                          Ver resumen del proyecto
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </article>

                    {/* ---------- Reverso: resumen ---------- */}
                    <article
                      className="flip-face flip-back card-surface absolute inset-0 flex flex-col p-7 cursor-pointer border-sky-400/70"
                      aria-hidden={!isFlipped}
                    >
                      <p className="font-mono text-[11px] font-bold text-sky-400 mb-3">Resumen del proyecto</p>
                      <h3 className="text-lg md:text-xl tracking-tight text-slate-100 mb-5">{project.title}</h3>
                      <p className="text-[15px] text-slate-300 leading-[1.85]">{project.description}</p>

                      <div className="mt-6 mb-6 flex items-center gap-3 rounded-r-lg border-l-2 border-sky-400 bg-slate-900/60 px-4 py-4">
                        <Zap className="w-4 h-4 text-sky-400 shrink-0" />
                        <p className="text-[13px] font-bold text-sky-400 leading-snug">Impacto: {project.impact}</p>
                      </div>

                      <Tags tags={project.tags} />

                      <button
                        type="button"
                        tabIndex={isFlipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation()
                          setFlipped(null)
                        }}
                        className="mt-auto pt-6 inline-flex items-center gap-1.5 self-start font-mono text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors"
                      >
                        Volver a la tarjeta
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </article>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
