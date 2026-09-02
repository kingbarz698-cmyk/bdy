'use client';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { LetterModal } from '@/components/interaction/LetterModal';

/* ------------------------------------------------------------------ */
/* Small vector accents                                               */
/* ------------------------------------------------------------------ */

function EnvelopeIcon() {
  return (
    <svg width="20" height="16" viewBox="0 0 24 20" fill="none">
      <rect x="1" y="1" width="22" height="18" rx="3" fill="#0D9488" stroke="#F59E0B" strokeWidth="2" />
      <path d="M2.5 3.5L12 11l9.5-7.5" stroke="#F59E0B" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BowSVG() {
  return (
    <svg width="86" height="54" viewBox="0 0 86 54" fill="none">
      <path
        d="M43 26 C 35 6, 8 4, 5 18 C 3 30, 24 30, 43 26 Z"
        fill="#5EEAD4"
        stroke="#0F172A"
        strokeWidth="3"
      />
      <path
        d="M43 26 C 51 6, 78 4, 81 18 C 83 30, 62 30, 43 26 Z"
        fill="#2DD4BF"
        stroke="#0F172A"
        strokeWidth="3"
      />
      <circle cx="43" cy="26" r="7" fill="#0D9488" stroke="#0F172A" strokeWidth="3" />
    </svg>
  );
}

function GiftBoxSVG({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 190" className={className}>
      <defs>
        <pattern id="giftStripes" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="26" height="26" fill="#3B82F6" />
          <rect width="13" height="26" fill="#22C55E" />
        </pattern>
        <filter id="giftShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* soft ground shadow */}
      <ellipse cx="110" cy="176" rx="66" ry="9" fill="#0F172A" opacity="0.18" filter="url(#giftShadow)" />

      {/* box body — diagonal stripe pattern */}
      <rect x="32" y="70" width="156" height="98" rx="10" fill="url(#giftStripes)" stroke="#0F172A" strokeWidth="4" />

      {/* box lid rim — solid coral band along the top edge */}
      <rect x="28" y="56" width="164" height="30" rx="8" fill="#FB7185" stroke="#0F172A" strokeWidth="4" />

      {/* cross ribbon */}
      <rect x="98" y="52" width="24" height="116" fill="#2DD4BF" stroke="#0F172A" strokeWidth="3" />
      <rect x="28" y="66" width="164" height="18" fill="#2DD4BF" stroke="#0F172A" strokeWidth="3" />

      {/* little sparkle accents */}
      <circle cx="48" cy="130" r="3" fill="#FDE68A" />
      <circle cx="172" cy="146" r="3" fill="#FDE68A" />
    </svg>
  );
}

function RibbonLoops({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 60" className={className} style={style} fill="none">
      <defs>
        <linearGradient id="ribbonGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="25%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#22C55E" />
          <stop offset="75%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <path
        d="M15 8 C -8 28, 25 52, 55 30 C 70 18, 130 18, 145 30 C 175 52, 208 28, 185 8"
        stroke="url(#ribbonGradient)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M15 8 C -8 28, 25 52, 55 30 C 70 18, 130 18, 145 30 C 175 52, 208 28, 185 8"
        stroke="#0F172A"
        strokeWidth="9"
        strokeOpacity="0.12"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ConfettiDot({ color, top, left, size, delay }: { color: string; top: string; left: string; size: number; delay: string }) {
  return (
    <span
      className="absolute rounded-full animate-drift"
      style={{ top, left, width: size, height: size, backgroundColor: color, animationDelay: delay }}
    />
  );
}

const CONFETTI = [
  { color: '#FFD600', top: '6%', left: '10%', size: 8, delay: '0s' },
  { color: '#22D3EE', top: '14%', left: '86%', size: 6, delay: '0.4s' },
  { color: '#F472B6', top: '30%', left: '4%', size: 7, delay: '0.8s' },
  { color: '#A855F7', top: '46%', left: '90%', size: 6, delay: '0.2s' },
  { color: '#FFD600', top: '62%', left: '8%', size: 8, delay: '0.6s' },
  { color: '#22D3EE', top: '76%', left: '88%', size: 7, delay: '1s' },
];

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

export function FinalSurpriseSection({
  letterText,
  letterClosing,
  finalPhotoUrl,
  title,
  recipientName,
  age,
  finalMessage,
}: {
  letterText: string;
  letterClosing?: string;
  finalPhotoUrl?: string;
  title: string;
  recipientName: string;
  age: number;
  finalMessage: string;
}) {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isBoxOpen, setIsBoxOpen] = useState(false);

  return (
    <section
      className="relative overflow-hidden pb-16"
      style={{
        background: 'linear-gradient(180deg, #00D2FF 0%, #FF7A00 50%, #FF2E93 100%)',
      }}
    >
      {/* Vintage inner border */}
      <div
        className="pointer-events-none absolute inset-4 rounded-[16px] z-[1]"
        style={{ border: '2px solid rgba(255,255,255,0.6)' }}
      />

      {/* Confetti */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        {CONFETTI.map((c, i) => (
          <ConfettiDot key={i} {...c} />
        ))}
      </div>

      {/* Sticky header */}
      <div className="sticky top-4 z-10 px-8 pt-10 pb-2 max-w-xl mx-auto">
        <h2 className="font-instrument text-[2.25rem] md:text-5xl text-deep-violet leading-[1.05] uppercase whitespace-pre-line">
          {title}
        </h2>
      </div>

      {/* Birthday announcement */}
      <div className="relative z-[3] px-8 pb-6 max-w-xl mx-auto text-center">
        <span className="font-instrument text-[5rem] md:text-[7rem] leading-[0.85] text-white drop-shadow-md block">
          {age}
        </span>
        <p className="font-instrument text-[1.75rem] md:text-4xl text-midnight leading-tight mt-1">
          Happy Birthday, {recipientName}.
        </p>
        <p className="font-manrope text-[13px] md:text-[14px] text-midnight/80 mt-3 max-w-sm mx-auto leading-relaxed whitespace-pre-line">
          {finalMessage}
        </p>
      </div>

      {/* Unboxing gift — closed until tapped, then reveals the photo */}
      <div className="relative z-[3] px-6 pt-6 pb-4 max-w-xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          onClick={() => setIsBoxOpen(true)}
          role="button"
          aria-label="Buka kado untuk melihat foto"
          className="cursor-pointer select-none"
          style={{
            width: 230,
            minHeight: 220,
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto',
          }}
        >
          {/* Gift box illustration — fades out once opened, revealing the photo */}
          <motion.div
            initial={false}
            animate={
              isBoxOpen
                ? { opacity: 0, scale: 0.85, y: -10 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            style={{ gridArea: '1 / 1', width: 230, position: 'relative' }}
          >
            <GiftBoxSVG className="w-full h-auto" />
            <div
              style={{
                position: 'absolute',
                top: -28,
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            >
              <BowSVG />
            </div>
          </motion.div>

          {/* Closed-state hint */}
          {!isBoxOpen && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ gridArea: '1 / 1' }}
              className="font-manrope text-[12px] text-white bg-midnight/40 px-3 py-1.5 rounded-full whitespace-nowrap"
            >
              Ketuk kado untuk membuka
            </motion.span>
          )}

          {/* Polaroid photo — pops with spring bounce only after the box is opened */}
          <motion.div
            initial={false}
            animate={
              isBoxOpen
                ? { scale: 1, opacity: 1, y: 0 }
                : { scale: 0.6, opacity: 0, y: 16 }
            }
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: isBoxOpen ? 0.3 : 0 }}
            style={{ gridArea: '1 / 1', width: 145 }}
            className="bg-paper p-3 pb-6 rounded-[6px] shadow-[0_18px_36px_rgba(15,23,42,0.35)] border-2 border-midnight/10"
          >
            <div className="w-full aspect-[4/5] rounded-[3px] overflow-hidden bg-blue-soft flex items-center justify-center">
              {finalPhotoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={finalPhotoUrl} alt="Our favourite memory" className="w-full h-full object-cover" />
              ) : (
                <span className="type-meta text-teal-deep/70 text-[10px] text-center px-2 leading-relaxed">
                  [FINAL PHOTO — our favourite memory]
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Ribbon loops floating below the box */}
        <RibbonLoops
          style={{ width: 230, margin: '-8px auto 0' }}
          className="animate-ribbon-float"
        />

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: 0.3 }}
          onClick={() => setIsLetterOpen(true)}
          className="mt-8 inline-flex items-center gap-3 bg-teal-deep text-white font-manrope font-bold text-[14px] md:text-[15px] leading-tight px-7 py-4 rounded-full border-[3px] border-amber-gold shadow-[0_10px_26px_rgba(15,23,42,0.25)] active:scale-95 transition-transform"
        >
          <span className="text-left">
            Ketik untuk<br />Membaca Surat
          </span>
          <span className="shrink-0 bg-white/15 rounded-full p-2">
            <EnvelopeIcon />
          </span>
        </motion.button>

        <p className="mt-3 font-manrope text-[12px] text-slate-navy">
          Click to see our message
        </p>
      </div>

      {/* Letter modal, triggered by the CTA button */}
      <LetterModal
        isOpen={isLetterOpen}
        onClose={() => setIsLetterOpen(false)}
        letterText={letterText}
        letterClosing={letterClosing}
      />
    </section>
  );
}
