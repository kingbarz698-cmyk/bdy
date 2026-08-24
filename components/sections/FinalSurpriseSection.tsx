import { TextReveal } from '@/components/interaction/TextReveal';
import { Parallax } from '@/components/interaction/Parallax';

export function FinalSurpriseSection() {
  return (
    <section className="px-gutter md:px-gutter-md lg:px-gutter-lg pt-section-y pb-12 max-w-page mx-auto">
      {/* Down Arrow indicator (from Letter to Final Surprise) */}
      <div className="flex justify-center mb-16">
         <span className="text-gold font-light text-2xl">↓</span>
      </div>

      <div className="border border-rule bg-paper rounded-[12px] p-6 lg:p-8 shadow-soft relative mb-16 max-w-2xl mx-auto">
        <TextReveal>
          <div className="flex items-start justify-between mb-8">
            <div>
              <h2 className="font-instrument text-[2.75rem] md:text-5xl lg:text-6xl text-navy uppercase tracking-tight leading-[1.05]">
                <span className="text-gold mr-3">●</span>
                FINAL<br />SURPRISE
              </h2>
              <span className="type-meta text-muted mt-4 block">Instrument Serif</span>
            </div>
          </div>
        </TextReveal>

        <Parallax speed={0.15} className="w-full aspect-[4/5] bg-blue-soft/30 rounded-lg border border-rule flex items-center justify-center overflow-hidden">
           <div className="absolute inset-0 flex items-center justify-center text-muted type-meta">[FINAL PHOTO]</div>
        </Parallax>
        
        <div className="flex justify-between items-center mt-6">
          <span className="type-label text-navy tracking-widest">BEBE</span>
          <span className="type-meta text-navy">01.01</span>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="border-t border-rule pt-8 pb-8 flex flex-col items-center gap-6 max-w-2xl mx-auto">
        <div className="flex gap-6 type-meta text-navy uppercase tracking-widest text-[10px]">
          <a href="#" className="hover:text-gold transition-colors">Memories</a>
          <a href="#" className="hover:text-gold transition-colors">20 Things</a>
          <a href="#" className="hover:text-gold transition-colors">Letter</a>
        </div>
        <div className="type-meta text-muted text-[10px]">
          © 2026 For Bebe
        </div>
      </footer>
    </section>
  );
}
