'use client';

/**
 * FloatingAccents
 * ----------------
 * A lightweight, purely-vector decorative overlay (stars, ribbon squiggles,
 * hearts, dots) meant to be dropped into any section as an absolutely
 * positioned layer. Reuses the drift/sway/ribbon-float keyframes already
 * defined in globals.css so every section shares the same gentle, organic
 * motion language instead of static clip-art.
 *
 * Usage:
 *   <section className="relative overflow-hidden ...">
 *     <FloatingAccents tone="onLight" layout={1} />
 *     ...actual content (give it a higher z-index, e.g. z-10)...
 *   </section>
 */

type Tone = 'onLight' | 'onDark' | 'vivid';

const PALETTES: Record<Tone, string[]> = {
  // Saturated accents for pale / cream backgrounds
  onLight: ['#FB7185', '#F59E0B', '#22C55E', '#3B82F6', '#A855F7'],
  // Soft pastel accents for already-colourful / dark backgrounds
  onDark: ['#FFFFFF', '#FDE68A', '#BAE6FD', '#FBCFE8', '#D9F99D'],
  // High-saturation rainbow accents for the celebratory gradient sections
  vivid: ['#FFD600', '#22D3EE', '#F472B6', '#A855F7', '#34D399'],
};

function StarShape({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L14.6 9h7.4l-6 4.4 2.3 7.1L12 16.1 5.7 20.5 8 13.4 2 9h7.4L12 2z"
        fill={color}
      />
    </svg>
  );
}

function HeartShape({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21s-7.5-4.6-10.3-9.2C-0.1 8.2 1.6 4 5.6 4c2.2 0 3.8 1.2 4.6 2.6C11 5.2 12.6 4 14.8 4c4 0 5.7 4.2 3.9 7.8C19.5 16.4 12 21 12 21z"
        fill={color}
      />
    </svg>
  );
}

function RibbonSquiggle({ color, width }: { color: string; width: number }) {
  return (
    <svg width={width} height={width * 0.3} viewBox="0 0 100 30" fill="none">
      <path
        d="M8 6 C -4 16, 14 26, 28 15 C 35 9, 65 9, 72 15 C 86 26, 104 16, 92 6"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

/** Four hand-placed layouts so sections don't feel copy-pasted. */
const LAYOUTS: {
  stars: { top: string; left: string; size: number; delay: string }[];
  hearts: { top: string; left: string; size: number; delay: string }[];
  ribbons: { top: string; left: string; width: number; rotate: number; delay: string }[];
}[] = [
  {
    stars: [
      { top: '8%', left: '10%', size: 16, delay: '0s' },
      { top: '18%', left: '88%', size: 12, delay: '0.5s' },
      { top: '62%', left: '6%', size: 14, delay: '1s' },
      { top: '85%', left: '80%', size: 18, delay: '0.3s' },
    ],
    hearts: [
      { top: '32%', left: '92%', size: 12, delay: '0.4s' },
      { top: '75%', left: '14%', size: 10, delay: '0.9s' },
    ],
    ribbons: [{ top: '48%', left: '2%', width: 90, rotate: -12, delay: '0s' }],
  },
  {
    stars: [
      { top: '12%', left: '82%', size: 14, delay: '0.2s' },
      { top: '40%', left: '4%', size: 18, delay: '0.7s' },
      { top: '70%', left: '90%', size: 12, delay: '0.1s' },
    ],
    hearts: [
      { top: '10%', left: '8%', size: 14, delay: '0.6s' },
      { top: '90%', left: '30%', size: 10, delay: '1.1s' },
    ],
    ribbons: [{ top: '82%', left: '70%', width: 100, rotate: 8, delay: '0.3s' }],
  },
  {
    stars: [
      { top: '6%', left: '46%', size: 12, delay: '0.3s' },
      { top: '28%', left: '92%', size: 16, delay: '0.8s' },
      { top: '58%', left: '3%', size: 14, delay: '0s' },
      { top: '94%', left: '55%', size: 12, delay: '0.5s' },
    ],
    hearts: [{ top: '46%', left: '95%', size: 12, delay: '0.2s' }],
    ribbons: [{ top: '16%', left: '6%', width: 80, rotate: -6, delay: '0.6s' }],
  },
  {
    stars: [
      { top: '14%', left: '6%', size: 14, delay: '0.4s' },
      { top: '50%', left: '94%', size: 12, delay: '0.9s' },
      { top: '88%', left: '10%', size: 16, delay: '0.1s' },
    ],
    hearts: [
      { top: '6%', left: '90%', size: 10, delay: '0.7s' },
      { top: '68%', left: '5%', size: 12, delay: '0.2s' },
    ],
    ribbons: [{ top: '34%', left: '84%', width: 90, rotate: 14, delay: '0.5s' }],
  },
];

export function FloatingAccents({
  tone = 'onLight',
  layout = 1,
}: {
  tone?: Tone;
  layout?: 1 | 2 | 3 | 4;
}) {
  const palette = PALETTES[tone];
  const { stars, hearts, ribbons } = LAYOUTS[(layout - 1) % LAYOUTS.length];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[1]">
      {stars.map((s, i) => (
        <div
          key={`star-${i}`}
          className="absolute animate-drift"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        >
          <StarShape color={palette[i % palette.length]} size={s.size} />
        </div>
      ))}
      {hearts.map((h, i) => (
        <div
          key={`heart-${i}`}
          className="absolute animate-float"
          style={{ top: h.top, left: h.left, animationDelay: h.delay }}
        >
          <HeartShape color={palette[(i + 2) % palette.length]} size={h.size} />
        </div>
      ))}
      {ribbons.map((r, i) => (
        <div
          key={`ribbon-${i}`}
          className="absolute animate-ribbon-float"
          style={{
            top: r.top,
            left: r.left,
            transform: `rotate(${r.rotate}deg)`,
            animationDelay: r.delay,
          }}
        >
          <RibbonSquiggle color={palette[(i + 1) % palette.length]} width={r.width} />
        </div>
      ))}
    </div>
  );
}
