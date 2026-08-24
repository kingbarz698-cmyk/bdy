'use client';
import { TextReveal } from '@/components/interaction/TextReveal';
import { useEffect, useRef, useState } from 'react';

export function MemoryHorizontalScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll listener to determine which card is active in the center
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth * 0.7; // Approx width of card + gap
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const cards = [
    { num: '03', label: 'Moment', labelColor: '#FF6B4A', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop' },
    { num: '04', label: 'Escape', labelColor: '#3B82F6', img: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=600&auto=format&fit=crop' },
    { num: '05', label: 'Together', labelColor: '#FF0055', img: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?q=80&w=600&auto=format&fit=crop' },
  ];

  return (
    <section 
      className="relative py-24 mx-auto overflow-hidden flex flex-col min-h-screen"
      style={{ background: 'radial-gradient(circle at center, #A3E635 0%, #86EFAC 100%)' }}
    >
      {/* Sticky Header */}
      <div className="sticky top-4 z-20 px-6 md:px-12 lg:px-24 mb-12">
        <TextReveal>
          <div className="flex flex-col gap-1 relative">
            <span className="font-dm text-[#FF7A00] text-lg md:text-xl block mb-2 tracking-wider">06</span>
            <h2 className="font-instrument text-5xl md:text-6xl lg:text-7xl text-[#0D1B2A] uppercase tracking-tight leading-[0.95] max-w-sm">
              MEMORY HORIZONTAL<br />SCROLL
            </h2>
            
            {/* Vector Sticker Badge (Memories) */}
            <div className="absolute top-0 right-4 md:right-12 xl:right-32 animate-float" style={{ animationDelay: '0.5s' }}>
               <div className="bg-[#2DD4BF] border-[3px] border-white text-white font-manrope font-bold py-2 px-6 rounded-full shadow-lg transform rotate-12 text-lg whitespace-nowrap">
                  Memories
               </div>
            </div>
          </div>
        </TextReveal>
      </div>
      
      {/* Horizontal Scroll Gallery */}
      <div 
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pl-6 md:pl-12 lg:pl-24 pr-[50vw] pb-12 pt-4 gap-6 md:gap-8 w-full relative z-10 items-center min-h-[55vh]"
        style={{ scrollBehavior: 'smooth' }}
      >
        {cards.map((card, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div 
              key={card.num}
              className={`snap-center shrink-0 w-[70vw] md:w-[400px] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive ? 'scale-100 opacity-100' : 'scale-90 opacity-60'}`}
            >
              <div className="w-full aspect-[4/5] bg-white rounded-[16px] shadow-xl overflow-hidden relative">
                {/* Number Tag */}
                <span className="absolute top-6 left-6 font-dm font-bold text-xl md:text-2xl text-white z-10 drop-shadow-md">
                  {card.num}
                </span>
                
                {/* Image */}
                <img 
                  src={card.img} 
                  alt={`Memory ${card.num}`} 
                  className="w-full h-full object-cover saturate-110"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Indicator Track Bar */}
      <div className="relative z-20 px-6 md:px-12 lg:px-24 mt-auto pb-8">
         <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
            <span className="font-dm text-sm md:text-base font-bold text-[#0D1B2A]">0{cards.length + 2}</span>
            
            {/* Track Line & Pills */}
            <div className="flex-1 flex items-center relative h-10">
               {/* Background Track Line */}
               <div className="absolute left-0 right-0 h-[2px] bg-[#0D1B2A]/20"></div>
               
               {/* Active Pills Container */}
               <div className="absolute inset-0 flex items-center justify-center gap-2 overflow-hidden pointer-events-none">
                  {cards.map((card, idx) => (
                    <div 
                      key={card.label}
                      className={`px-4 py-1.5 rounded-full text-white font-manrope font-bold text-xs uppercase tracking-wider transition-all duration-500 transform ${activeIndex === idx ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-4 absolute'}`}
                      style={{ backgroundColor: card.labelColor }}
                    >
                      {card.label}
                    </div>
                  ))}
               </div>
            </div>

            <span className="font-dm text-sm md:text-base font-bold text-[#0D1B2A]">03</span>
         </div>
      </div>
    </section>
  );
}
