'use client';
import { TextReveal } from '@/components/interaction/TextReveal';
import { ImageReveal } from '@/components/interaction/ImageReveal';
import { useEffect, useRef } from 'react';

export function ThingsThatFeelLikeBebeSection() {
  const stripeRef = useRef<HTMLDivElement>(null);
  
  // Custom hook logic to ensure smooth stripe animation without AI-slop stutter
  useEffect(() => {
    let animationFrameId: number;
    let offset = 0;
    const speed = 0.5; // pixels per frame

    const animateStripes = () => {
      offset -= speed;
      // Using CSS custom properties to drive the background position
      if (stripeRef.current) {
         stripeRef.current.style.setProperty('--stripe-offset', `${offset}px`);
      }
      animationFrameId = requestAnimationFrame(animateStripes);
    };

    animateStripes();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section 
      className="relative px-6 py-24 mx-auto overflow-hidden flex flex-col"
      style={{
        background: 'radial-gradient(circle at center, #FFE047 0%, #FACC15 100%)',
      }}
      ref={stripeRef}
    >
      {/* Sticky Header */}
      <div className="sticky top-4 z-20 md:px-12 lg:px-24 mb-10 w-full max-w-xl mx-auto text-left">
        <TextReveal>
          <div className="flex flex-col gap-1">
            <span className="font-dm font-bold text-[#EA580C] text-[15px] block mb-1">07</span>
            <h2 className="font-instrument text-[36px] md:text-5xl lg:text-6xl text-[#0F172A] uppercase tracking-tight leading-[1.05]">
              THINGS THAT FEEL<br />LIKE BEBE
            </h2>
          </div>
        </TextReveal>
      </div>

      {/* Asymmetrical Moodboard Grid */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-xl mx-auto relative z-10">
        
        {/* Top Left: Coffee (1:1 with Coral Dashed Border) */}
        <ImageReveal delay={100} className="col-span-1">
          <div className="w-full aspect-square rounded-[14px] p-2 bg-transparent border-[3px] border-dashed border-[#E0533C]/80 relative overflow-hidden">
             {/* Using a solid border inside to frame the image away from dashes */}
             <div className="w-full h-full rounded-[10px] overflow-hidden border-2 border-white bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop" 
                  alt="A warm cup of coffee"
                  className="w-full h-full object-cover saturate-110"
                />
             </div>
          </div>
        </ImageReveal>

        {/* Top Right: Cat Portrait (4:5 with Candy Stripe Border) */}
        <ImageReveal delay={200} className="col-span-1">
          <div 
            className="w-full aspect-[4/5] rounded-[14px] p-2 relative overflow-hidden"
            style={{
              background: `repeating-linear-gradient(
                -45deg,
                #3B82F6,
                #3B82F6 10px,
                #FFFFFF 10px,
                #FFFFFF 20px
              )`,
              backgroundPosition: 'var(--stripe-offset, 0px) var(--stripe-offset, 0px)'
            }}
          >
             <div className="w-full h-full rounded-[10px] overflow-hidden border-2 border-white bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop" 
                  alt="Portrait of a cat"
                  className="w-full h-full object-cover saturate-110"
                />
             </div>
          </div>
        </ImageReveal>

        {/* Bottom Span: Relaxing Cat (16:9 with Candy Stripe Border) */}
        <ImageReveal delay={350} className="col-span-2">
          <div 
            className="w-full aspect-video rounded-[14px] p-2 relative overflow-hidden"
            style={{
              background: `repeating-linear-gradient(
                -45deg,
                #3B82F6,
                #3B82F6 10px,
                #FFFFFF 10px,
                #FFFFFF 20px
              )`,
              backgroundPosition: 'var(--stripe-offset, 0px) var(--stripe-offset, 0px)'
            }}
          >
             <div className="w-full h-full rounded-[10px] overflow-hidden border-2 border-white bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=800&auto=format&fit=crop" 
                  alt="Relaxing cat sleeping"
                  className="w-full h-full object-cover saturate-110"
                />
             </div>
          </div>
        </ImageReveal>
        
      </div>

      {/* Bottom Pill Badge */}
      <div className="w-full flex justify-center mt-6 relative z-10">
        <TextReveal delay={500}>
          <div className="bg-[#FF5733] border-[2px] border-white rounded-full px-6 py-2 shadow-lg">
             <span className="font-manrope font-bold text-white text-[13px] tracking-[0.05em] uppercase">
                CAPTION WITH BEBE
             </span>
          </div>
        </TextReveal>
      </div>

    </section>
  );
}
