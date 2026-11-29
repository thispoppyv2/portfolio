import type { Badge } from "lucide-react"
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"

/* ------------------------------------------------------------------ */
/* Refraction map                                                      */
/* ------------------------------------------------------------------ */
/**
 * Builds a displacement map for a rounded rect.
 * Only the outer `bezel` px refract (like the curved edge of a glass slab);
 * the flat face stays neutral (128,128) = no displacement.
 *
 * R = x displacement, G = y displacement, 128 = zero.
 * The vector points INWARD, so the rim shows content pulled from inside
 * the card, which gives the typical magnified/bent edge of iOS 26 glass.
 * Strength follows a convex squircle profile (steep at the edge, flat inside).
 */
function buildDisplacementMap(w: number, h: number, radius: number, bezel: number) {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d")!
  const img = ctx.createImageData(w, h)
  const d = img.data

  const cx = w / 2
  const cy = h / 2
  const hx = w / 2 - radius
  const hy = h / 2 - radius

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - cx
      const py = y + 0.5 - cy
      const qx = Math.abs(px) - hx
      const qy = Math.abs(py) - hy
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const outside = Math.hypot(ox, oy)
      const sd = outside + Math.min(Math.max(qx, qy), 0) - radius // <0 inside
      const dist = -sd // distance from edge, inward

      let nx = 0
      let ny = 0
      if (qx > 0 && qy > 0) {
        nx = (Math.sign(px) * qx) / outside
        ny = (Math.sign(py) * qy) / outside
      } else if (qx > qy) {
        nx = Math.sign(px)
      } else {
        ny = Math.sign(py)
      }

      let r = 128
      let g = 128
      if (dist >= 0 && dist < bezel) {
        const t = dist / bezel // 0 at edge -> 1 at inner bezel
        // convex squircle height profile -> its slope drives refraction
        const slope = Math.pow(1 - t, 3)
        // outward normal (nx,ny); displacement samples inward => -n
        r = 128 + 127 * -nx * slope
        g = 128 + 127 * -ny * slope
      }

      const i = (y * w + x) * 4
      d[i] = r
      d[i + 1] = g
      d[i + 2] = 128
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL()
}

/** SVG backdrop-filter refraction only works in Chromium. */
function supportsSvgBackdrop() {
  if (typeof navigator === "undefined") return false
  const ua = navigator.userAgent
  return /Chrome|Chromium|Edg/.test(ua) && !/Firefox/.test(ua)
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
const RADIUS = 16 // matches rounded-2xl
const BEZEL = 26 // px of curved glass edge
const REFRACTION = 34 // max px displacement at the very edge
const ABERRATION = 0.18 // chromatic split (0 = off)

function SectionCard({ item }: { item: any }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const uid = useId().replace(/:/g, "")
  const filterId = `lg-${uid}`

  const [size, setSize] = useState({ w: 0, h: 0 })
  const [mapUrl, setMapUrl] = useState("")
  const [canRefract, setCanRefract] = useState(false)

  useEffect(() => setCanRefract(supportsSvgBackdrop()), [])

  // Track size
  useLayoutEffect(() => {
    const el = cardRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize({ w: Math.round(width), h: Math.round(height) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Rebuild map when size changes
  useEffect(() => {
    if (!canRefract || !size.w || !size.h) return
    const id = requestAnimationFrame(() =>
      setMapUrl(buildDisplacementMap(size.w, size.h, RADIUS, BEZEL))
    )
    return () => cancelAnimationFrame(id)
  }, [size, canRefract])

  // Cursor specular
  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    let rafId = 0
    const onPointerMove = (e: PointerEvent) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        el.style.setProperty("--glass-x", `${e.clientX - rect.left}px`)
        el.style.setProperty("--glass-y", `${e.clientY - rect.top}px`)
      })
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("pointermove", onPointerMove)
    }
  }, [])

  const refracting = canRefract && !!mapUrl
  const ring = {
    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    maskComposite: "exclude",
  } as const

  return (
    <div
      ref={cardRef}
      className="group/glass relative isolate w-full flex flex-col gap-4 p-5 rounded-2xl text-card-foreground text-pretty
        transition-transform duration-300 ease-out hover:-translate-y-0.5
        shadow-[0_18px_40px_-12px_rgba(0,0,0,0.28),0_2px_6px_rgba(0,0,0,0.08)]"
    >
      {/* SVG refraction filter (R/G/B displaced separately => chromatic edge) */}
      {refracting && (
        <svg aria-hidden="true" width="0" height="0" className="absolute pointer-events-none">
          <defs>
            <filter
              id={filterId}
              x="0"
              y="0"
              width={size.w}
              height={size.h}
              filterUnits="userSpaceOnUse"
              primitiveUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              {/* soft frost on the flat face */}
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="frost" />
              <feImage
                href={mapUrl}
                x="0"
                y="0"
                width={size.w}
                height={size.h}
                preserveAspectRatio="none"
                result="map"
              />
              {/* R */}
              <feDisplacementMap
                in="frost"
                in2="map"
                scale={REFRACTION * (1 + ABERRATION)}
                xChannelSelector="R"
                yChannelSelector="G"
                result="dispR"
              />
              <feColorMatrix
                in="dispR"
                type="matrix"
                values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="chR"
              />
              {/* G */}
              <feDisplacementMap
                in="frost"
                in2="map"
                scale={REFRACTION}
                xChannelSelector="R"
                yChannelSelector="G"
                result="dispG"
              />
              <feColorMatrix
                in="dispG"
                type="matrix"
                values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                result="chG"
              />
              {/* B */}
              <feDisplacementMap
                in="frost"
                in2="map"
                scale={REFRACTION * (1 - ABERRATION)}
                xChannelSelector="R"
                yChannelSelector="G"
                result="dispB"
              />
              <feColorMatrix
                in="dispB"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                result="chB"
              />
              <feBlend in="chR" in2="chG" mode="screen" result="rg" />
              <feBlend in="rg" in2="chB" mode="screen" result="rgb" />
              {/* iOS glass vibrancy */}
              <feColorMatrix in="rgb" type="saturate" values="1.6" />
            </filter>
          </defs>
        </svg>
      )}

      {/* Glass body: the only layer that touches the backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden
          bg-card/10 dark:bg-card/[0.06]"
        style={{
          backdropFilter: refracting
            ? `url(#${filterId}) brightness(1.06)`
            : "blur(10px) saturate(1.6) brightness(1.06)",
          WebkitBackdropFilter: refracting ? undefined : "blur(10px) saturate(1.6) brightness(1.06)",
        }}
      />

      {/* Rim light: always-on thin edge (top-left bright, bottom-right dim) like light through a bevel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl p-px opacity-80 dark:opacity-60"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.75), rgba(255,255,255,0.08) 35%, rgba(255,255,255,0.02) 65%, rgba(255,255,255,0.45))",
          ...ring,
        }}
      />

      {/* Inner glow: simulates glass thickness on the bezel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl
          shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(255,255,255,0.12),inset_0_0_22px_rgba(255,255,255,0.07)]"
      />

      {/* Cursor-driven specular */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl p-[1.5px]"
        style={{
          background:
            "radial-gradient(240px circle at var(--glass-x, -999px) var(--glass-y, -999px), rgba(255,255,255,0.95), rgba(255,255,255,0.25) 40%, transparent 72%)",
          ...ring,
        }}
      />

      {/* Header Row */}
      <div className="relative z-10 w-full flex flex-row items-start gap-3.5">
        {item.thumbnail && (
          <div className="shrink-0 size-20 sm:size-24 p-1.5 rounded-2xl bg-white/10 ring-1 ring-inset ring-white/20 backdrop-blur-[2px]">
            <img
              src={item.thumbnail}
              alt={item.title || item.degree}
              className="w-full h-full object-contain rounded-xl"
            />
          </div>
        )}

        <div className="w-full min-w-0 flex flex-col justify-between gap-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-balance">
              {item.title || item.degree}
            </h3>
            {item.link && <LinkPreview url={item.link} />}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {(item.company || item.school || item.role) && (
              <h4 className="text-sm sm:text-base font-medium text-primary text-balance">
                {item.company || item.school || item.role}
              </h4>
            )}
            {item.gwa && (
              <span className="inline-flex items-center gap-1 rounded-md bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary ring-1 ring-inset ring-primary/30">
                GWA {item.gwa}
              </span>
            )}
          </div>

          <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
            {item.date}
          </span>
        </div>
      </div>

      {/* Body & Tech Badges */}
      <div className="relative z-10 flex flex-col flex-grow min-w-0">
        <p className="text-sm text-foreground/85 mb-4 leading-relaxed text-pretty">
          {item.description}
        </p>

        {item.technologies && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {item.technologies.map((tech: string) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SectionCard
