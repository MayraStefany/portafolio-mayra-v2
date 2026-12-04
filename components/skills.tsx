/**
 * SKILLS SECTION - "02 / Toolkit"
 *
 * Seis categorías de tecnologías con icono, color propio y chips.
 * Las tarjetas entran en cascada y el icono gira suavemente al pasar el mouse.
 */

"use client"

import { Cloud, Code2, Database, Rocket, Server, Settings, type LucideIcon } from "lucide-react"
import Reveal, { SectionHeader } from "@/components/reveal"

const skillCategories: { title: string; skills: string[]; icon: LucideIcon; color: string }[] = [
  {
    title: "Cloud & Infrastructure",
    skills: ["Azure", "AWS", "Kubernetes", "Docker", "Terraform", "VMware"],
    icon: Cloud,
    color: "text-sky-400",
  },
  {
    title: "Automation & Scripting",
    skills: ["Bash", "PowerShell", "Python", "Ansible", "Go", "Ruby"],
    icon: Settings,
    color: "text-fuchsia-400",
  },
  {
    title: "CI/CD & DevOps",
    skills: ["Jenkins", "GitHub Actions", "GitLab CI", "ArgoCD", "Spinnaker", "Helm"],
    icon: Rocket,
    color: "text-emerald-400",
  },
  {
    title: "Data & MLOps",
    skills: ["MLOps", "Docker", "MLflow", "Airflow", "Apache Spark", "DVC"],
    icon: Database,
    color: "text-orange-400",
  },
  {
    title: "Frontend & Web Apps",
    skills: ["React", "TypeScript", "Responsive UI", "Firebase", "REST APIs", "Git"],
    icon: Code2,
    color: "text-indigo-400",
  },
  {
    title: "Enterprise Tools",
    skills: ["IIS", "SAP", "Microsoft Teams", "SQL Server", "PostgreSQL", "Oracle"],
    icon: Server,
    color: "text-slate-300",
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          index="02"
          eyebrow="Toolkit"
          title="Skills & Tech Stack"
          subtitle="Dominio en múltiples plataformas y tecnologías para soluciones integrales de infraestructura."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon
            return (
              <Reveal key={category.title} delay={idx * 90}>
                <div className="card-surface group p-6 h-full">
                  <Icon
                    className="w-6 h-6 text-slate-200 mb-4 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                    strokeWidth={1.6}
                  />
                  <h3 className={`text-base mb-4 ${category.color}`}>{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span key={skill} className="tech-chip">
                        {skill}
                      </span>
                    ))}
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
