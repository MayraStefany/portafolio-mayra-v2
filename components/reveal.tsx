/**
 * REVEAL - Animación de entrada al hacer scroll
 *
 * Envuelve cualquier bloque y lo anima (fade + desplazamiento) cuando entra
 * en el viewport. Usa IntersectionObserver y respeta prefers-reduced-motion
 * (ver .reveal en globals.css).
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

type Direction = "up" | "left" | "right" | "scale"

interface RevealProps {
  children: ReactNode
  delay?: number
  direction?: Direction
  className?: string
  as?: ElementType
  style?: CSSProperties
}

export default function Reveal({ children, delay = 0, direction = "up", className = "", as, style }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const Tag = (as ?? "div") as ElementType

  return (
    <Tag
      ref={ref}
      data-dir={direction}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  )
}

/** Encabezado de sección: "01 / PERFIL" + título con gradiente */
export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
}: {
  index: string
  eyebrow: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="text-center mb-14">
      <Reveal>
        <p className="font-mono text-xs font-bold tracking-[0.25em] text-blue-400 uppercase mb-5">
          {index} / {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="section-title text-5xl md:text-6xl font-light tracking-tighter pb-2">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={200}>
          <p className="mt-6 text-slate-300 max-w-[680px] mx-auto leading-relaxed">{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}
