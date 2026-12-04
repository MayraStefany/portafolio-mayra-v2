/**
 * FOOTER - Contacto
 *
 * Branding, navegación rápida, datos de contacto y redes
 * (LinkedIn, GitHub y descarga del CV).
 */

"use client"

import Link from "next/link"
import { ExternalLink } from "lucide-react"
import Reveal from "@/components/reveal"

const CV_URL = "/CV_Mayra%20Torres%20Munares.pdf"

const quickLinks = [
  { label: "Inicio", href: "#home" },
  { label: "Sobre mí", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Proyectos", href: "#projects" },
  { label: "Experiencia", href: "#experience" },
]

const socials = [
  { label: "LinkedIn", short: "in", href: "https://linkedin.com/in/mayra-stefany-torres-munares" },
  { label: "GitHub", short: "gh", href: "https://github.com/MayraStefany" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="mt-16 border-t border-slate-800 bg-[#040915] px-4 pt-20 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1.3fr_1fr] gap-10 mb-14">
          {/* Branding */}
          <Reveal>
            <p className="font-extrabold tracking-tight mb-3">
              <span className="text-sm text-slate-300">Mayra</span>{" "}
              <span className="text-xl text-blue-300">| DevOps Engineer</span>
            </p>
            <p className="text-[13px] text-slate-300 leading-[1.9] max-w-[230px]">
              Soluciones de infraestructura, automatización y escalabilidad para empresas modernas.
            </p>
          </Reveal>

          {/* Navegación */}
          <Reveal delay={100}>
            <h4 className="text-slate-100 mb-5">Navegación</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-blue-300 hover:text-sky-300 hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contacto */}
          <Reveal delay={200}>
            <h4 className="text-slate-100 mb-5">Contacto</h4>
            <ul className="space-y-2.5 text-[13px] text-slate-300">
              <li>
                <a href="mailto:mayratorresmunares@gmail.com" className="hover:text-sky-300 transition-colors">
                  mayratorresmunares@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+51951062517" className="hover:text-sky-300 transition-colors">
                  +51 951 062 517
                </a>
              </li>
              <li>Ubicación: Perú</li>
            </ul>
          </Reveal>

          {/* Redes */}
          <Reveal delay={300}>
            <h4 className="text-slate-100 mb-5">Sígueme</h4>
            <div className="flex items-center gap-4 text-[13px] text-slate-300">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  aria-label={s.label}
                  className="font-bold hover:text-sky-300 hover:-translate-y-0.5 transition-all duration-300"
                >
                  {s.short}
                </a>
              ))}
              <a
                href={CV_URL}
                download="CV_Mayra Torres Munares.pdf"
                title="Descargar CV"
                aria-label="Descargar CV"
                className="hover:text-sky-300 hover:-translate-y-0.5 transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="pt-7 border-t border-slate-800 flex flex-col md:flex-row gap-2 justify-between text-xs">
          <p className="text-slate-300">© {currentYear} Mayra Torres. Todos los derechos reservados.</p>
          <p className="text-slate-500">Diseñado y desarrollado con pasión por la tecnología.</p>
        </div>
      </div>
    </footer>
  )
}
