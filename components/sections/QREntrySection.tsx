import { FloatingAccents } from '@/components/decoration/FloatingAccents';

export function QREntrySection() {
  return (
    <section className="h-[100dvh] w-full flex flex-col items-center justify-center bg-cream relative snap-start overflow-hidden">
      <FloatingAccents tone="onLight" layout={3} />

      <div className="relative z-10 flex flex-col items-center gap-10 md:gap-12 w-full max-w-sm px-6">
        <h1 className="font-manrope text-xs md:text-sm tracking-[0.2em] text-navy uppercase text-center leading-relaxed">
          A LITTLE SOMETHING FOR BEBE
        </h1>
        <div className="w-56 h-56 md:w-64 md:h-64 bg-white border border-rule p-4 flex items-center justify-center shadow-sm">
           {/* Placeholder for QR Code */}
           <div className="w-full h-full border border-dashed border-rule/50 flex flex-col items-center justify-center gap-2">
             <span className="type-meta text-muted text-[10px]">[QR CODE]</span>
           </div>
        </div>
        <p className="font-manrope text-xs tracking-widest text-navy uppercase flex items-center gap-2">
          <span className="w-2 h-px bg-navy"></span>
          SCAN TO OPEN
          <span className="w-2 h-px bg-navy"></span>
        </p>
      </div>
      <div className="absolute bottom-12 z-10 type-meta text-navy tracking-widest">
        01.01
      </div>
    </section>
  );
}
