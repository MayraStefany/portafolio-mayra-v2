/**
 * REVEAL - Animación de entrada al hacer scroll
 *
 * Envuelve cualquier bloque y lo anima (fade + desplazamiento corto) cuando
 * entra en el viewport. Usa IntersectionObserver y respeta
 * prefers-reduced-motion (ver .reveal en globals.css).
 */

"use client"

import { useEffect, useRef, useState, type ReactNode, type ElementType, type CSSProperties } from "react"

export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  as?: ElementType
  style?: CSSProperties
}

export default function Reveal({ children, delay = 0, className = "", as, style }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const Tag = (as ?? "div") as ElementType

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  )
}

/** Encabezado de sección: título + subtítulo opcional, alineados a la izquierda */
export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-12 md:mb-14 max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-slate-50">{title}</h2>
      {subtitle && <p className="mt-4 text-slate-400 leading-relaxed">{subtitle}</p>}
    </Reveal>
  )
}
