import { heroVisual } from '@content/site.config.ts'
import { Image } from '@/components/Image.tsx'
import { useLocale } from '@/lib/locale.tsx'
import { usePointerDepth } from '@/lib/motion.ts'

/**
 * The object at the centre of the hero.
 *
 * It is a drawing, and it says so: a lens seen down its own axis — barrel
 * rings, a knurled grip, an aperture and a single index mark — in the same
 * monoline idiom as the signature, painted entirely in `currentColor` so one
 * mark is correct in both themes. There is no camera body, no model name and
 * no exposure numbers on it, because the repository holds no photograph of
 * Omar's own camera and a drawing that pretended to be one would be claiming
 * equipment on his behalf. See `heroVisual` in content/site.config.ts for how
 * to replace it with a real photograph.
 *
 * The motion is one idea: focus. The whole drawing resolves out of a blur once
 * on arrival, and the barrel drifts a few pixels against the pointer the way a
 * lens separates when you turn it. Both are bounded, both are decorative, and
 * both start from a composed static state — `usePointerDepth` already declines
 * the drift for a coarse pointer, for reduced motion and on a narrow screen,
 * and the focus pull is behind a `prefers-reduced-motion` guard in CSS.
 *
 * One structural note: the focus animation is applied to a single wrapping
 * group, never to the drawn elements themselves. Animating them individually
 * meant the animation's own `opacity: 1` won over each element's opacity
 * attribute, and the aperture filled in as a flat disc.
 */
export function HeroVisual() {
  const { locale } = useLocale()
  const depthRef = usePointerDepth<HTMLDivElement>(7)

  if (heroVisual.image) {
    return (
      <div className="hero__visual hero__visual--photo" ref={depthRef}>
        <Image image={heroVisual.image} locale={locale} sizeKey="portrait" priority cover />
      </div>
    )
  }

  return (
    <div className="hero__visual" ref={depthRef} aria-hidden="true">
      <svg className="lens" viewBox="0 0 200 200" focusable="false" aria-hidden="true">
        <g className="lens__focus" fill="none" stroke="currentColor">
          {/* Barrel: three rings, weighted so the middle one reads as the
              front element's rim and the others as the mount behind it. */}
          <circle cx="100" cy="100" r="93" strokeWidth="1" opacity="0.22" />
          <circle cx="100" cy="100" r="79" strokeWidth="1.6" opacity="0.5" />
          <circle cx="100" cy="100" r="64" strokeWidth="1" opacity="0.34" />

          {/* The knurled grip: short ticks around the barrel, drawn as one
              dashed ring rather than sixty separate marks. */}
          <circle
            cx="100"
            cy="100"
            r="86"
            strokeWidth="5"
            strokeDasharray="1 7"
            opacity="0.26"
          />

          {/* The aperture: six straight blades, open. */}
          <path
            d="M100 56 L138 78 L138 122 L100 144 L62 122 L62 78 Z"
            strokeWidth="1.3"
            opacity="0.62"
          />
          <path
            d="M100 72 L124 86 L124 114 L100 128 L76 114 L76 86 Z"
            strokeWidth="1.1"
            opacity="0.34"
          />

          {/* The glass, and the one highlight that makes it glass rather than a
              hole. Both stay faint: the drawing is line, not fill. */}
          <circle cx="100" cy="100" r="26" fill="currentColor" stroke="none" opacity="0.07" />
          <path
            d="M83 92 a20 20 0 0 1 14 -11"
            strokeWidth="2.25"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* The index mark, where a lens carries one: a single line at the top
              of the barrel, with the short travel it turns through. */}
          <path d="M100 3 L100 15" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
          <path
            d="M78 8 A96 96 0 0 1 122 8"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.22"
          />
        </g>
      </svg>
    </div>
  )
}
