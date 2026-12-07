/**
 * FOOTER - Contacto
 *
 * Llamada a contactar, datos de contacto, redes (LinkedIn, GitHub)
 * y descarga del CV.
 */

"use client"

import { ArrowUpRight, Download } from "lucide-react"

const CV_URL = "/CV_Mayra%20Torres%20Munares.pdf"

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/mayra-stefany-torres-munares" },
  { label: "GitHub", href: "https://github.com/MayraStefany" },
]

const linkClass = "text-slate-400 transition-colors duration-200 hover:text-slate-50"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="scroll-mt-16 border-t border-slate-800 bg-[#040915] px-4 pt-24 pb-10 md:pt-32">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-slate-50">Hablemos</h2>
          <p className="mt-4 leading-relaxed text-slate-400">
            Soluciones de infraestructura, automatización y escalabilidad para empresas modernas.
          </p>
          <a
            href="mailto:mayratorresmunares@gmail.com"
            className="mt-8 inline-block text-xl md:text-2xl font-medium text-sky-400 underline decoration-sky-400/30 underline-offset-[6px] transition-colors hover:text-sky-300 hover:decoration-sky-300"
          >
            mayratorresmunares@gmail.com
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-slate-800 pt-10 sm:grid-cols-3">
          <div>
            <h3 className="mb-4 text-sm font-medium text-slate-100">Contacto</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="tel:+51951062517" className={linkClass}>
                  +51 951 062 517
                </a>
              </li>
              <li className="text-slate-400">Perú</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium text-slate-100">Redes</h3>
            <ul className="space-y-2.5 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 ${linkClass}`}
                  >
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-medium text-slate-100">Currículum</h3>
            <a
              href={CV_URL}
              download="CV_Mayra Torres Munares.pdf"
              className={`inline-flex items-center gap-1.5 text-sm ${linkClass}`}
            >
              <Download className="h-4 w-4" aria-hidden />
              Descargar CV (PDF)
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 md:flex-row">
          <p>© {currentYear} Mayra Torres. Todos los derechos reservados.</p>
          <p>Diseñado y desarrollado con pasión por la tecnología.</p>
        </div>
      </div>
    </footer>
  )
}
