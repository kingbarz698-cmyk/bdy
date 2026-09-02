import { TextReveal } from '@/components/interaction/TextReveal';
import { Parallax } from '@/components/interaction/Parallax';
import { ImageReveal } from '@/components/interaction/ImageReveal';
import { Settings } from '@/lib/content';
import { FloatingAccents } from '@/components/decoration/FloatingAccents';

export function HeroSection({ settings }: { settings: Settings }) {
  return (
    <section 
      className="relative px-6 md:px-12 lg:px-24 pt-12 pb-24 min-h-[95vh] flex flex-col mx-auto overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #00C4B4 0%, #00A896 100%)',
      }}
    >
      <FloatingAccents tone="onDark" layout={4} />

      {/* Pattern Overlay / Accessories */}
      <div className="absolute inset-0 pointer-events-none opacity-80 z-0 flex items-center justify-between px-2 md:px-8">
         {/* Left Pattern Accents */}
         <div className="flex flex-col gap-12 w-8 md:w-16">
            <div className="w-full aspect-square bg-[#FF007F] rotate-12 clip-path-triangle"></div>
            <div className="w-full h-2 bg-[#FFE600] -rotate-45"></div>
            <div className="w-8 h-8 rounded-full border-4 border-[#FF5733] opacity-90"></div>
            <div className="w-full aspect-square bg-[#FFE600] rotate-45"></div>
            <div className="w-full h-3 bg-[#FF007F] rotate-[20deg]"></div>
         </div>
         {/* Right Pattern Accents */}
         <div className="flex flex-col gap-12 w-8 md:w-16 items-end">
            <div className="w-full aspect-square bg-[#FFE600] rotate-[-15deg]"></div>
            <div className="w-6 h-6 rounded-full bg-[#FF5733]"></div>
            <div className="w-full h-2 bg-[#FF007F] rotate-45"></div>
            <div className="w-full aspect-square border-[5px] border-[#FFE600] rotate-[30deg]"></div>
            <div className="w-full h-3 bg-[#FF5733] -rotate-[15deg]"></div>
         </div>
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col h-full">
        {/* Top Bar Editorial */}
        <TextReveal delay={100} className="w-full">
          <div className="flex justify-between items-end border-b border-[#0A192F]/20 pb-4 mb-8">
            <span className="font-dm text-[11px] md:text-xs tracking-widest text-[#0A192F] opacity-90">01/01/2026</span>
            <span className="font-dm font-bold text-base md:text-lg text-[#0A192F]">Bebe.</span>
          </div>
        </TextReveal>

        {/* Hero Headline */}
        <TextReveal delay={200}>
          <h1 className="font-instrument text-[3.5rem] md:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-[#FFD166] max-w-[8ch] mb-10 drop-shadow-sm whitespace-pre-line">
            {settings.heroLine}
          </h1>
        </TextReveal>

        {/* Hero Photography Frame */}
        <ImageReveal delay={400} className="w-full relative aspect-[4/5] md:aspect-[3/4] rounded-[16px] overflow-hidden shadow-2xl border-[3px] border-white/10 z-20 mx-auto max-w-xl">
          <Parallax speed={0.2} className="w-full h-full absolute inset-0 bg-[#0A192F]/5">
            {settings.heroPhotoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.heroPhotoUrl}
                alt={`Portrait of ${settings.recipientName}`}
                className="w-full h-full object-cover saturate-110 contrast-105"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#0A192F]/5">
                <span className="font-manrope text-[11px] text-[#0A192F]/60 text-center px-6">
                  [FOTO — belum diunggah, upload lewat halaman admin]
                </span>
              </div>
            )}
          </Parallax>
        </ImageReveal>

        {/* Footer Text */}
        <TextReveal delay={600} className="mt-8 self-center text-center">
          <p className="font-manrope text-xs md:text-sm text-[#0A192F] opacity-90 leading-relaxed max-w-sm mx-auto">
            {settings.heroMeta} — celebrating the moments, the smiles, and the journey of turning twenty.
          </p>
        </TextReveal>
      </div>
    </section>
  );
}
