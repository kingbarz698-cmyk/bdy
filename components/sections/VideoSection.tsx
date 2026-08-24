'use client';
import { TextReveal } from '@/components/interaction/TextReveal';
import { ImageReveal } from '@/components/interaction/ImageReveal';

export function VideoSection() {
  return (
    <section 
      className="relative px-6 py-24 mx-auto overflow-hidden flex flex-col"
      style={{
        background: 'radial-gradient(circle at center, #6EE7B7 0%, #2DD4BF 100%)',
      }}
    >
      {/* Sticky Header */}
      <div className="sticky top-4 z-20 md:px-12 lg:px-24 mb-10 w-full max-w-xl mx-auto text-left">
        <TextReveal>
          <div className="flex items-center gap-3">
            <span className="font-dm font-bold text-[#F97316] text-[15px] mb-1">09</span>
            <h2 className="font-instrument text-[36px] md:text-5xl lg:text-6xl text-[#0F172A] uppercase tracking-tight leading-[1.05]">
              VIDEO
            </h2>
          </div>
        </TextReveal>
      </div>

      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        {/* Video Thumbnail */}
        <ImageReveal delay={100} className="w-full mb-10">
          <div className="w-full aspect-[16/10] bg-white rounded-[16px] overflow-hidden relative shadow-lg">
             <img 
                src="https://images.unsplash.com/photo-1542596594-649edbc13630?q=80&w=800&auto=format&fit=crop" 
                alt="Video Thumbnail Candid"
                className="w-full h-full object-cover saturate-110"
             />
          </div>
        </ImageReveal>

        {/* Play Button with Multi-Border Continuous Pulse Animation */}
        <div className="w-full max-w-xs mb-8 flex justify-center animate-[bounce_1s_ease-out_0.2s]">
          <TextReveal delay={200}>
            {/* The outer glowing multi-layered border container */}
            <div 
              className="p-[3px] rounded-full relative group cursor-pointer"
              style={{
                background: 'linear-gradient(90deg, #0D9488 50%, #FB7185 50%)',
                animation: 'pulse 3s cubic-bezier(0.4, 0, 0.2, 1) infinite'
              }}
            >
              {/* The inner Cream pill button */}
              <button 
                className="w-full min-w-[240px] py-4 rounded-full bg-[#FFFBEB] text-[#0F172A] font-manrope font-bold text-[14px] tracking-[0.08em] uppercase transition-transform duration-300 group-hover:scale-[0.98] flex items-center justify-center gap-2 shadow-sm border border-transparent group-hover:border-[#0F172A]/10"
              >
                PLAY <span className="text-[12px] leading-none mb-[1px]">▷</span>
              </button>
            </div>
          </TextReveal>
        </div>

        {/* Caption */}
        <TextReveal delay={300}>
          <p className="font-manrope text-[12px] text-[#1E293B] opacity-80 leading-[1.5] text-center max-w-sm px-4">
            High quality, natural play of a morning someone reminds what candid smiles are meant to visually be.
          </p>
        </TextReveal>
      </div>

    </section>
  );
}
