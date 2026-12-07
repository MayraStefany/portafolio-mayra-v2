/**
 * PROJECTS SECTION
 *
 * Tarjetas que giran en 3D: al hacer clic se muestra el resumen del proyecto
 * (descripción + impacto + tecnologías). Solo una tarjeta puede estar
 * volteada a la vez: al abrir otra, la anterior vuelve a su frente.
 *
 * - Filtros por categoría (las tarjetas re-animan y se cierran al cambiar)
 * - Zoom suave de la imagen en hover
 *
 * Imágenes en /public/projects.
 */

"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, Zap } from "lucide-react"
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
    <section id="projects" className="scroll-mt-16 px-4 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          title="Proyectos destacados"
          subtitle="Proyectos personales donde desarrollo código, exploro IA y diseño soluciones escalables desde el frontend hasta la automatización."
        />

        {/* Filtros */}
        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar proyectos">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => changeFilter(f.id)}
                aria-pressed={selected === f.id}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  selected === f.id
                    ? "border-slate-100 bg-slate-100 text-slate-950"
                    : "border-slate-800 text-slate-300 hover:border-slate-600 hover:text-slate-100"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid: key = filtro para relanzar la animación al cambiar */}
        <div key={selected} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((project, idx) => {
            const isFlipped = flipped === project.title
            const toggle = () => setFlipped(isFlipped ? null : project.title)

            return (
              <Reveal key={project.title} delay={(idx % 2) * 100} className="h-full">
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
                      <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-800">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col p-6 md:p-7">
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <h3 className="text-lg font-semibold tracking-tight text-slate-50">{project.title}</h3>
                          <span className="shrink-0 rounded-full border border-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                            {project.status}
                          </span>
                        </div>

                        <p className="text-[15px] leading-relaxed text-slate-400">{project.description}</p>

                        <div className="mt-5">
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
                          className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
                        >
                          Ver resumen del proyecto
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </article>

                    {/* ---------- Reverso: resumen ---------- */}
                    <article
                      className="flip-face flip-back card-surface absolute inset-0 flex cursor-pointer flex-col overflow-y-auto p-6 md:p-7"
                      aria-hidden={!isFlipped}
                    >
                      <h3 className="mb-4 text-lg font-semibold tracking-tight text-slate-50">{project.title}</h3>
                      <p className="text-[15px] leading-relaxed text-slate-400">{project.description}</p>

                      <div className="my-6 flex items-start gap-3 rounded-lg bg-sky-400/10 px-4 py-3.5">
                        <Zap className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden />
                        <p className="text-sm leading-snug text-sky-200">
                          <span className="font-semibold text-sky-300">Impacto:</span> {project.impact}
                        </p>
                      </div>

                      <Tags tags={project.tags} />

                      <button
                        type="button"
                        tabIndex={isFlipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation()
                          setFlipped(null)
                        }}
                        className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Volver a la tarjeta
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
