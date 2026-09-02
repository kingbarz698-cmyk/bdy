'use client';
import { useRef, useEffect } from 'react';
import { TextReveal } from '@/components/interaction/TextReveal';
import { Thing, Settings } from '@/lib/content';
import { FloatingAccents } from '@/components/decoration/FloatingAccents';

export function TwentyThingsSection({ things, settings }: { things: Thing[]; settings: Settings }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const cards = wrapperRef.current.querySelectorAll('.stack-card');
      
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const el = card as HTMLElement;
        
        // Sticky logic creates natural overlap.
        // We add a slight visual scale down effect to the card underneath 
        // as it approaches the top threshold (e.g. 20px)
        const topThreshold = 20 + (index * 4); // slight offset per card
        
        if (rect.top <= topThreshold + 10 && index < cards.length - 1) {
          // Card is stuck at the top, start scaling it down slightly
          // based on how far the *next* card is.
          const nextCard = cards[index + 1];
          if (nextCard) {
            const nextRect = nextCard.getBoundingClientRect();
            // Distance from current card top to next card top
            const distance = nextRect.top - rect.top;
            // Max distance before overlap
            const maxDistance = rect.height;
            
            if (distance < maxDistance) {
               // Calculate scale between 1 and 0.95
               const progress = 1 - (distance / maxDistance);
               const scale = Math.max(0.95, 1 - (progress * 0.05));
               el.style.transform = `scale(${scale})`;
               el.style.transformOrigin = 'top center';
            } else {
               el.style.transform = 'scale(1)';
            }
          }
        } else {
          el.style.transform = 'scale(1)';
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      className="relative px-6 py-24 mx-auto flex flex-col"
      style={{
        background: 'radial-gradient(circle at center, #FF7A45 0%, #FF5722 100%)',
      }}
    >
      <FloatingAccents tone="onDark" layout={3} />

      <TextReveal>
        <div className="mb-16">
          <h2 className="font-instrument text-5xl md:text-6xl lg:text-7xl text-[#0F172A] text-center leading-[1.05] uppercase tracking-tight max-w-xl mx-auto drop-shadow-sm whitespace-pre-line">
            {settings.twentyThingsTitle}
          </h2>
        </div>
      </TextReveal>
      
      {/* Sticky Stack Wrapper */}
      <div ref={wrapperRef} className="max-w-[340px] md:max-w-md mx-auto pb-[50vh] relative w-full perspective-1000">
        
        {things.map((thing, idx) => {
          // Alternate themes for Card 1 (Orange) and Card 2 (Yellow) styling
          const isOdd = idx % 2 === 0;
          
          return (
            <div 
              key={idx}
              className="stack-card sticky transition-transform ease-out duration-100 will-change-transform z-10"
              style={{ 
                top: `${20 + (idx * 10)}px`, // Staggered top sticking
                marginTop: idx === 0 ? '0' : '40vh',
                zIndex: idx + 10
              }}
            >
              {/* Paper Layers Animation Wrapper */}
              <div className="relative w-full h-full animate-[float_4s_cubic-bezier(0.4,0,0.2,1)_infinite_alternate]">
                
                {/* Accent Paper Layer 1 (Back/Top) */}
                <div 
                  className="absolute -top-2 -left-2 -right-2 h-12 rounded-t-[16px] -z-20 border-[2px] border-[#0F172A]"
                  style={{ backgroundColor: isOdd ? '#2DD4BF' : '#06B6D4' }}
                ></div>
                
                {/* Accent Paper Layer 2 (Back/Bottom) */}
                <div 
                  className="absolute -bottom-2 -left-2 -right-2 h-12 rounded-b-[16px] -z-10 border-[2px] border-[#0F172A]"
                  style={{ backgroundColor: isOdd ? '#FFD166' : '#3B82F6' }}
                ></div>

                {/* Main Card Container */}
                <div 
                  className="w-full rounded-[16px] p-6 shadow-xl relative z-10 border-[2px] border-[#0F172A] flex flex-col gap-6"
                  style={{ backgroundColor: isOdd ? '#F97316' : '#F59E0B' }}
                >
                  
                  {/* Card Header */}
                  <div className="flex flex-col gap-2">
                    <span className="font-dm font-bold text-[15px] text-[#FFFEE0]">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <h3 className="font-instrument text-[34px] text-[#0F172A] uppercase leading-[1.05] tracking-tight">
                      {thing.keyword}
                    </h3>
                  </div>

                  {/* Photo + Caption (same layout for every card) */}
                  <div className="w-full aspect-square bg-[#0F172A]/10 rounded-[10px] border-[2px] border-[#0F172A] overflow-hidden">
                    {thing.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={thing.photoUrl}
                        alt={thing.keyword}
                        className="w-full h-full object-cover saturate-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="font-manrope text-[10px] text-[#0F172A]/50 text-center px-2">
                          [FOTO]
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="font-manrope text-[12px] text-[#0F172A] leading-[1.5] opacity-90">
                    {thing.observation}
                  </p>
                  
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
