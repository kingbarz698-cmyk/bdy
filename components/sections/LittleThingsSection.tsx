'use client';
import { TextReveal } from '@/components/interaction/TextReveal';
import { Parallax } from '@/components/interaction/Parallax';
import { Settings } from '@/lib/content';

/* ------------------------------------------------------------------ */
/* Small vector accents (pure SVG, no images) — stars & hearts        */
/* ------------------------------------------------------------------ */

function StarIcon({ color, size = 16 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L14.6 9h7.4l-6 4.4 2.3 7.1L12 16.1 5.7 20.5 8 13.4 2 9h7.4L12 2z"
        fill={color}
      />
    </svg>
  );
}

function HeartIcon({ color, size = 14 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21s-7.5-4.6-10.3-9.2C-0.1 8.2 1.6 4 5.6 4c2.2 0 3.8 1.2 4.6 2.6C11 5.2 12.6 4 14.8 4c4 0 5.7 4.2 3.9 7.8C19.5 16.4 12 21 12 21z"
        fill={color}
      />
    </svg>
  );
}

const CONFETTI = [
  { Icon: StarIcon, color: '#FBBF24', top: '4%', left: '6%', size: 18, delay: '0s' },
  { Icon: HeartIcon, color: '#FB7185', top: '10%', left: '82%', size: 14, delay: '0.4s' },
  { Icon: StarIcon, color: '#A855F7', top: '20%', left: '18%', size: 12, delay: '0.8s' },
  { Icon: StarIcon, color: '#06B6D4', top: '34%', left: '90%', size: 16, delay: '0.2s' },
  { Icon: HeartIcon, color: '#FBBF24', top: '46%', left: '4%', size: 18, delay: '0.6s' },
  { Icon: StarIcon, color: '#FB7185', top: '58%', left: '86%', size: 14, delay: '1s' },
  { Icon: HeartIcon, color: '#A855F7', top: '68%', left: '12%', size: 12, delay: '0.3s' },
  { Icon: StarIcon, color: '#06B6D4', top: '80%', left: '76%', size: 16, delay: '0.7s' },
  { Icon: HeartIcon, color: '#FBBF24', top: '88%', left: '30%', size: 14, delay: '1.1s' },
  { Icon: StarIcon, color: '#FB7185', top: '92%', left: '58%', size: 12, delay: '0.5s' },
];

function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[5]">
      {CONFETTI.map((c, i) => (
        <div
          key={i}
          className="absolute animate-drift"
          style={{ top: c.top, left: c.left, animationDelay: c.delay }}
        >
          <c.Icon color={c.color} size={c.size} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mini-scrapbook notebook illustration                               */
/* ------------------------------------------------------------------ */

function ScrapbookIllustration() {
  const threadColors = ['#FB7185', '#FBBF24', '#06B6D4', '#A855F7', '#34D399'];
  return (
    <div className="relative w-full">
      {/* Sway wrapper for the stitched binding threads */}
      <div className="absolute -left-3 top-2 bottom-2 flex flex-col justify-between z-20">
        {threadColors.map((c, i) => (
          <span
            key={i}
            className="block w-4 h-[3px] rounded-full animate-sway"
            style={{ backgroundColor: c, animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      <div
        className="relative rounded-[10px] border-[2px] border-midnight/80 shadow-[0_10px_28px_rgba(15,23,42,0.18)] px-4 pt-6 pb-4 rotate-[-6deg]"
        style={{ backgroundColor: '#C99A6B' }}
      >
        {/* washi tape */}
        <div className="absolute -top-3 right-3 w-10 h-5 rotate-[18deg] bg-sunburst/80 border border-midnight/30 rounded-[2px]" />
        {/* flower sticker */}
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-coral border-2 border-midnight/70" />

        <p className="font-instrument text-[13px] italic text-midnight/80 leading-snug mb-2">
          Mini-Scrapcord
        </p>
        <div className="space-y-1.5 mb-3">
          {[100, 90, 95, 70].map((w, i) => (
            <div
              key={i}
              className="h-[3px] rounded-full bg-midnight/25"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>

        <div className="inline-flex items-center gap-1 bg-paper/90 border border-midnight/30 rounded-full px-2 py-1">
          <span className="font-dm text-[9px] text-teal-deep font-bold">Bebe &amp; Nana</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ceramic flower bowl illustration                                   */
/* ------------------------------------------------------------------ */

const BOUQUET = [
  { color: '#EF4444', x: 20, y: 46, r: 12 }, // rose
  { color: '#F97316', x: 70, y: 40, r: 11 },
  { color: '#FBBF24', x: 96, y: 58, r: 10 },
  { color: '#F472B6', x: 40, y: 20, r: 10 },
  { color: '#A855F7', x: 66, y: 14, r: 9 },
  { color: '#818CF8', x: 92, y: 24, r: 9 },
  { color: '#F8FAFC', x: 10, y: 22, r: 9 },
  { color: '#F8FAFC', x: 55, y: 58, r: 8 },
  { color: '#34D399', x: 4, y: 60, r: 7 },
];

function FlowerBowlIllustration() {
  return (
    <div className="relative w-full">
      <svg viewBox="0 0 120 90" className="w-full h-auto overflow-visible">
        {/* stems */}
        {BOUQUET.map((f, i) => (
          <line
            key={`stem-${i}`}
            x1={f.x + 3}
            y1={f.y + 6}
            x2="60"
            y2="72"
            stroke="#34D399"
            strokeWidth="1.5"
            opacity="0.6"
          />
        ))}
        {/* petals (simple flower blobs) */}
        {BOUQUET.map((f, i) => (
          <g key={`flower-${i}`}>
            <circle cx={f.x} cy={f.y} r={f.r} fill={f.color} stroke="#0F172A" strokeWidth="1.2" opacity="0.95" />
            <circle cx={f.x} cy={f.y} r={f.r * 0.4} fill="#FBBF24" opacity="0.9" />
          </g>
        ))}

        {/* bowl */}
        <path
          d="M12 70 Q60 96 108 70 L100 84 Q60 100 20 84 Z"
          fill="#FDE68A"
          stroke="#0F172A"
          strokeWidth="2"
        />
        <ellipse cx="60" cy="70" rx="48" ry="10" fill="#FBCFE8" stroke="#0F172A" strokeWidth="2" />
        {/* bowl floral pattern */}
        {[24, 44, 64, 84].map((cx, i) => (
          <circle key={i} cx={cx} cy="78" r="3.5" fill={['#F87171', '#34D399', '#FBBF24', '#A855F7'][i % 4]} />
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Photo keychain illustration                                        */
/* ------------------------------------------------------------------ */

const BEAD_COLORS = ['#FB7185', '#FBBF24', '#34D399', '#38BDF8', '#A855F7', '#F472B6'];

function KeychainIllustration({ photoUrl }: { photoUrl?: string }) {
  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Ring */}
      <div className="w-6 h-6 rounded-full border-[3px] border-midnight bg-transparent -mb-2 z-20" />

      {/* Beaded strap — swaying */}
      <div className="animate-sway-slow flex items-center gap-1.5 mb-1 z-10">
        {BEAD_COLORS.map((c, i) => (
          <span
            key={i}
            className="block w-3 h-3 rounded-full border border-midnight/50"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>

      {/* Acrylic photo frame */}
      <div className="bg-paper p-2 pb-4 rounded-[10px] border-[2px] border-midnight shadow-[0_14px_30px_rgba(15,23,42,0.22)] w-[150px] rotate-[3deg]">
        <div className="w-full aspect-[4/5] rounded-[6px] overflow-hidden bg-blue-soft border border-midnight/20 flex items-center justify-center">
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl} alt="Us together" className="w-full h-full object-cover" />
          ) : (
            <span className="type-meta text-teal-deep/70 text-[10px] text-center px-2">
              [PHOTO OF US]
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

export function LittleThingsSection({ settings }: { settings: Settings }) {
  return (
    <section className="relative overflow-hidden bg-mint">
      {/* Holographic rainbow glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #FBBF24 0%, #FB7185 35%, #38BDF8 65%, transparent 75%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 w-[420px] h-[420px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, #A855F7 0%, #06B6D4 40%, #FBBF24 75%, transparent 80%)',
        }}
      />
      {/* paper grain texture */}
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.06] mix-blend-multiply" />

      {/* Confetti stars & hearts */}
      <Confetti />

      {/* Sticky top bar + title */}
      <div className="sticky top-0 z-20 px-6 pt-8 pb-6 bg-mint/85 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-teal-deep pb-3 mb-8 max-w-page mx-auto">
          <span className="font-dm font-bold text-[15px] text-teal-deep tracking-tight">
            {settings.heroMeta}
          </span>
          <span className="font-instrument font-bold text-[22px] text-midnight">
            {settings.recipientName}.
          </span>
        </div>
        <TextReveal>
          <h2 className="max-w-page mx-auto leading-[1.05] tracking-tight">
            {settings.littleThingsTitle.split('\n').map((line, i) => (
              <span
                key={i}
                className={
                  i === 0
                    ? 'block font-instrument text-[2.5rem] md:text-6xl lg:text-7xl text-golden-dark'
                    : 'block font-instrument font-bold text-[2.75rem] md:text-7xl lg:text-8xl text-cobalt'
                }
              >
                {line}
              </span>
            ))}
          </h2>
        </TextReveal>
      </div>

      {/* Illustration composition */}
      <div className="relative px-6 pt-6 pb-28 max-w-page mx-auto">
        <div className="relative mx-auto max-w-[340px] h-[440px] md:h-[480px]">
          <Parallax speed={0.35} maxOffset={22} className="absolute left-0 top-[110px] w-[42%] z-10">
            <ScrapbookIllustration />
          </Parallax>

          <Parallax speed={0.55} maxOffset={30} className="absolute right-0 top-0 w-[62%] z-20">
            <FlowerBowlIllustration />
          </Parallax>

          <Parallax speed={0.2} maxOffset={14} className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[44%] z-30">
            <KeychainIllustration photoUrl={settings.keychainPhotoUrl} />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
