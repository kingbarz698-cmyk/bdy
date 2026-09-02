'use client';
import { useEffect, useState } from 'react';
import { FloatingAccents } from '@/components/decoration/FloatingAccents';
import { Settings, Memory } from '@/lib/content';

export function OpeningSection({
  settings,
  memories,
}: {
  settings: Settings;
  memories: Memory[];
}) {
  const [stage, setStage] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Staggered reveal sequence (1-2 seconds total before transition out)
    const t1 = setTimeout(() => setStage(1), 300); 
    const t2 = setTimeout(() => setStage(2), 600); 
    const t3 = setTimeout(() => setStage(3), 900); 
    const t4 = setTimeout(() => setStage(4), 2200); // Trigger fade out
    const t5 = setTimeout(() => setIsVisible(false), 2900); // Remove from DOM

    // Lock scroll while intro is playing
    document.body.style.overflow = 'hidden';
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!isVisible) {
      document.body.style.overflow = '';
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <section 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out ${stage >= 4 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      style={{
        background: 'radial-gradient(circle at center, #FF7B5A 0%, #FF5733 100%)',
      }}
    >
      {/* Confetti Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingAccents tone="onDark" layout={1} />
        {/* Cobalt Blue (#2563EB) */}
        <div className="absolute top-[20%] left-[15%] w-3 h-3 bg-[#2563EB] rounded-full opacity-90 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="absolute top-[75%] right-[25%] w-4 h-2 bg-[#2563EB] rounded-sm rotate-45 opacity-90"></div>
        <div className="absolute bottom-[15%] left-[20%] w-3 h-3 bg-[#2563EB] rounded-full opacity-90"></div>

        {/* Mint Green (#10B981) */}
        <div className="absolute top-[35%] right-[15%] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-[#10B981] rotate-12 opacity-90"></div>
        <div className="absolute bottom-[25%] left-[30%] w-4 h-4 bg-[#10B981] rounded-sm rotate-12 opacity-90"></div>
        
        {/* Hot Pink (#EC4899) */}
        <div className="absolute top-[25%] right-[30%] w-3 h-3 bg-[#EC4899] rounded-full opacity-90"></div>
        <div className="absolute bottom-[20%] right-[40%] w-3 h-3 bg-[#EC4899] rounded-full opacity-90"></div>
        <svg className="absolute top-[40%] left-[10%] w-5 h-5 text-[#EC4899] rotate-[-20deg] opacity-90" viewBox="0 0 24 24" fill="currentColor">
           <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>

        {/* Bright Yellow (#FACC15) */}
        <div className="absolute top-[15%] left-[40%] w-4 h-4 bg-[#FACC15] rounded-full opacity-90"></div>
        <div className="absolute top-[60%] right-[10%] w-4 h-4 bg-[#FACC15] rounded-full opacity-90"></div>
        <div className="absolute bottom-[30%] right-[15%] w-2 h-6 bg-[#FACC15] rounded-full rotate-45 opacity-90"></div>
        <svg className="absolute top-[65%] left-[25%] w-6 h-6 text-[#FACC15] rotate-12 opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M4 12c4 0 6 4 6 4s2-4 6-4" />
        </svg>
      </div>

      {/* Header */}
      <div className="absolute top-0 w-full px-6 pt-12 pb-4 flex justify-between items-end max-w-page mx-auto" style={{ borderBottom: '1px solid #0F172A' }}>
        <span className="font-dm text-[11px] md:text-xs tracking-widest text-[#0F172A]">{settings.heroMeta}</span>
        <span className="font-dm font-bold text-base md:text-lg text-[#0F172A]">{settings.recipientName}.</span>
      </div>
      
      {/* Centered Stack */}
      <div className="flex flex-col items-center justify-center gap-2 md:gap-4 mt-8 w-full px-6 relative z-10">
        
        {/* Row 1: date */}
        <div className={`transition-all duration-700 transform ${stage >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="font-instrument text-[3.5rem] md:text-[5rem] text-[#FFF066] leading-none">{settings.heroMeta}</span>
        </div>
        
        {/* Row 2: X MONTHS */}
        <div className={`transition-all duration-700 transform ${stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="font-instrument text-[2.75rem] md:text-[4rem] text-[#0F172A] uppercase tracking-tight leading-none font-bold">
            {memories.length < 10 ? `0${memories.length}` : memories.length} MONTHS
          </span>
        </div>
        
        {/* Row 3: Arrow */}
        <div className={`transition-all duration-700 transform ${stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="font-instrument text-3xl md:text-4xl text-[#0F172A] leading-none font-bold">→</span>
        </div>
        
        {/* Row 4: FOR [name]. */}
        <div className={`transition-all duration-700 transform ${stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="font-instrument text-[2.75rem] md:text-[4rem] text-[#0F172A] uppercase tracking-tight leading-none font-bold">
            FOR {settings.recipientName}.
          </span>
        </div>
        
      </div>
    </section>
  );
}
