import { useEffect, useRef } from "react"

interface MagneticTextProps {
  text: string
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div"
  className?: string
  radius?: number
  strength?: number
  maxDistance?: number
  ease?: number
}

interface CharState {
  el: HTMLSpanElement | null
  baseX: number
  baseY: number
  x: number
  y: number
}

export function MagneticText({
  text,
  as: Component = "span",
  className,
  radius = 180,
  strength = 0.35,
  maxDistance = 16,
  ease = 0.14,
}: MagneticTextProps) {
  const containerRef = useRef<HTMLElement>(null)
  const charsRef = useRef<CharState[]>([])
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  })
  const rafRef = useRef<number | null>(null)

  const tokens = text.split(/(\s+)/)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReducedMotion) return

    const updateBasePositions = () => {
      for (const state of charsRef.current) {
        if (!state.el) continue
        const rect = state.el.getBoundingClientRect()
        state.baseX = rect.left + rect.width / 2 - state.x
        state.baseY = rect.top + rect.height / 2 - state.y
      }
    }

    updateBasePositions()

    const animate = () => {
      const { x: mx, y: my, active } = mouseRef.current
      let needsNextFrame = false

      for (const state of charsRef.current) {
        if (!state.el) continue

        let targetX = 0
        let targetY = 0

        if (active) {
          const dx = mx - state.baseX
          const dy = my - state.baseY
          const dist = Math.hypot(dx, dy)

          if (dist < radius && dist > 0.001) {
            const falloff = 1 - dist / radius
            const pull = Math.min(dist * strength, maxDistance) * falloff
            targetX = (dx / dist) * pull
            targetY = (dy / dist) * pull
          }
        }

        state.x += (targetX - state.x) * ease
        state.y += (targetY - state.y) * ease

        if (
          Math.abs(state.x) < 0.01 &&
          Math.abs(state.y) < 0.01 &&
          targetX === 0 &&
          targetY === 0
        ) {
          if (state.x !== 0 || state.y !== 0) {
            state.x = 0
            state.y = 0
            state.el.style.transform = ""
          }
        } else {
          state.el.style.transform = `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0)`
          needsNextFrame = true
        }
      }

      if (needsNextFrame || active) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        rafRef.current = null
      }
    }

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
      mouseRef.current.active = true
      startLoop()
    }

    const handlePointerLeave = () => {
      mouseRef.current.active = false
      startLoop()
    }

    const resizeObserver = new ResizeObserver(() => {
      updateBasePositions()
    })

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    window.addEventListener("scroll", updateBasePositions, { passive: true })
    document.addEventListener("pointerleave", handlePointerLeave)
    window.addEventListener("blur", handlePointerLeave)

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      resizeObserver.disconnect()
      window.removeEventListener("pointermove", handlePointerMove)
      window.removeEventListener("scroll", updateBasePositions)
      document.removeEventListener("pointerleave", handlePointerLeave)
      window.removeEventListener("blur", handlePointerLeave)

      for (const state of charsRef.current) {
        if (state.el) {
          state.el.style.transform = ""
        }
      }
    }
  }, [text, radius, strength, maxDistance, ease])

  let charIndex = 0
  charsRef.current.length = Array.from(text.replace(/\s+/g, "")).length

  return (
    <Component
      ref={containerRef as React.RefObject<never>}
      className={className}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((token, tokenIdx) => {
          if (/^\s+$/.test(token)) {
            return <span key={`space-${tokenIdx}`}>{token}</span>
          }

          return (
            <span
              key={`word-${tokenIdx}`}
              className="inline-block whitespace-nowrap"
            >
              {Array.from(token).map((char) => {
                const idx = charIndex++
                return (
                  <span
                    key={`char-${idx}`}
                    ref={(el) => {
                      if (!charsRef.current[idx]) {
                        charsRef.current[idx] = {
                          el,
                          baseX: 0,
                          baseY: 0,
                          x: 0,
                          y: 0,
                        }
                      } else {
                        charsRef.current[idx].el = el
                      }
                    }}
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                )
              })}
            </span>
          )
        })}
      </span>
    </Component>
  )
}
