import { TextReveal } from '@/components/interaction/TextReveal';
import { Parallax } from '@/components/interaction/Parallax';
import { Settings } from '@/lib/content';

export function BirthdaySection({ settings }: { settings: Settings }) {
  return (
    <section className="px-gutter md:px-gutter-md lg:px-gutter-lg py-section-y min-h-screen flex flex-col justify-center max-w-page mx-auto">
      <div className="max-w-xl mx-auto w-full">
        {/* Top 20 & Serif Metadata */}
        <div className="flex justify-between items-start mb-16">
          <span className="font-instrument text-[120px] md:text-[160px] leading-[0.75] text-navy tracking-tight -ml-2">
            {settings.age}
          </span>
          <span className="type-meta text-muted mt-2 hidden sm:block">Instrument Serif</span>
        </div>
        
        {/* Core Message */}
        <TextReveal>
          <div className="space-y-4 mb-12">
            <p className="type-label text-navy tracking-widest">{settings.recipientName}</p>
            <h2 className="font-instrument text-6xl md:text-8xl text-navy leading-[0.95] uppercase tracking-tight">
              Happy<br />Birthday.
            </h2>
          </div>
        </TextReveal>

        {/* Closing Letter & Date */}
        <TextReveal delay={150}>
          <p className="type-body-sm text-ink max-w-sm whitespace-pre-wrap mb-8 leading-relaxed">
            Personal closing message your contend my me and lined you&apos;s are birth and lnat&apos;s happy.
          </p>
          <p className="type-meta text-navy mb-16">
            {settings.anniversary}
          </p>
        </TextReveal>

        {/* Final Portrait Reveal */}
        <Parallax speed={0.3} className="aspect-[4/5] md:aspect-square w-full bg-paper border border-rule rounded-2xl overflow-hidden relative shadow-soft">
           <div className="absolute inset-0 flex items-center justify-center text-muted type-meta">
              [FINAL REVEAL PHOTO]
           </div>
        </Parallax>
      </div>
    </section>
  );
}
