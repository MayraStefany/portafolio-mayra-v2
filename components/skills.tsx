/**
 * SKILLS SECTION
 *
 * Seis categorías de tecnologías con icono y chips.
 */

"use client"

import { Cloud, Code2, Database, Rocket, Server, Settings, type LucideIcon } from "lucide-react"
import Reveal, { SectionHeader } from "@/components/reveal"

const skillCategories: { title: string; skills: string[]; icon: LucideIcon }[] = [
  {
    title: "Cloud & Infrastructure",
    skills: ["Azure", "AWS", "Kubernetes", "Docker", "Terraform", "VMware"],
    icon: Cloud,
  },
  {
    title: "Automation & Scripting",
    skills: ["Bash", "PowerShell", "Python", "Ansible", "Go", "Ruby"],
    icon: Settings,
  },
  {
    title: "CI/CD & DevOps",
    skills: ["Jenkins", "GitHub Actions", "GitLab CI", "ArgoCD", "Spinnaker", "Helm"],
    icon: Rocket,
  },
  {
    title: "Data & MLOps",
    skills: ["MLOps", "Docker", "MLflow", "Airflow", "Apache Spark", "DVC"],
    icon: Database,
  },
  {
    title: "Frontend & Web Apps",
    skills: ["React", "TypeScript", "Responsive UI", "Firebase", "REST APIs", "Git"],
    icon: Code2,
  },
  {
    title: "Enterprise Tools",
    skills: ["IIS", "SAP", "Microsoft Teams", "SQL Server", "PostgreSQL", "Oracle"],
    icon: Server,
  },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 px-4 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          title="Skills & Tech Stack"
          subtitle="Dominio en múltiples plataformas y tecnologías para soluciones integrales de infraestructura."
        />

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 border-t border-slate-800 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon
            return (
              <Reveal key={category.title} delay={(idx % 3) * 80}>
                <h3 className="mb-4 flex items-center gap-2.5 text-base font-semibold text-slate-100">
                  <Icon className="h-[18px] w-[18px] text-sky-400" strokeWidth={1.75} aria-hidden />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="tech-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
