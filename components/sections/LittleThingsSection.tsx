import { TextReveal } from '@/components/interaction/TextReveal';
import { ImageReveal } from '@/components/interaction/ImageReveal';

export function LittleThingsSection() {
  return (
    <section className="px-5 py-24 bg-cream max-w-page mx-auto overflow-hidden">
      <TextReveal>
        <div className="mb-16 lg:mb-24">
          <h2 className="font-instrument text-[2.75rem] md:text-5xl lg:text-6xl text-navy uppercase tracking-tight leading-[1.05]">
            <span className="text-gold mr-3">●</span>
            LITTLE THINGS<br />I REMEMBER
          </h2>
        </div>
      </TextReveal>

      {/* Photobox Keychains Container */}
      <div className="relative w-full h-[360px] max-w-[320px] mx-auto mt-4 mb-16">
        
        {/* Keychain 1 (Left, tilted back) */}
        <ImageReveal delay={100} className="absolute left-[10px] top-[50px] w-[100px] -rotate-[15deg] z-10">
          <div className="bg-paper p-2 pt-8 pb-3 border border-rule shadow-[0_4px_15px_rgba(0,0,0,0.06)] relative flex flex-col gap-2">
            {/* Hole */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cream border border-rule/40 shadow-inner"></div>
            {/* Frames */}
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
          </div>
        </ImageReveal>

        {/* Keychain 2 (Center, overlapping) */}
        <ImageReveal delay={200} className="absolute left-[100px] top-[70px] w-[100px] rotate-[8deg] z-20">
          <div className="bg-paper p-2 pt-8 pb-3 border border-rule shadow-[0_8px_25px_rgba(0,0,0,0.1)] relative flex flex-col gap-2">
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cream border border-rule/40 shadow-inner"></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
          </div>
        </ImageReveal>

        {/* Keychain 3 (Right, tilted forward) */}
        <ImageReveal delay={300} className="absolute right-[20px] top-[30px] w-[100px] rotate-[24deg] z-30">
          <div className="bg-paper p-2 pt-8 pb-3 border border-rule shadow-[0_12px_35px_rgba(0,0,0,0.15)] relative flex flex-col gap-2">
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cream border border-rule/40 shadow-inner"></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
            <div className="w-full aspect-square bg-blue-soft/30 border border-rule/30 flex items-center justify-center"><span className="type-meta text-muted text-[8px]">[PHOTO]</span></div>
          </div>
        </ImageReveal>

      </div>
    </section>
  );
}
