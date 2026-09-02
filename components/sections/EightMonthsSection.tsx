'use client';
import { Memory, Settings } from '@/lib/content';
import { FloatingAccents } from '@/components/decoration/FloatingAccents';

export function EightMonthsSection({
  memories,
  settings,
}: {
  memories: Memory[];
  settings: Settings;
}) {
  return (
    <section 
      className="relative pb-[40vh]"
      style={{
        background: 'radial-gradient(circle at top, #00D4FF 0%, #0099C6 100%)',
      }}
    >
      <FloatingAccents tone="onDark" layout={1} />

      {/* Top Bar Editorial */}
      <div className="absolute top-0 w-full px-6 md:px-12 pt-12 pb-4 flex justify-between items-end border-b border-[#0A192F]/20 max-w-page mx-auto z-10">
        <span className="font-dm text-[11px] md:text-xs tracking-widest text-[#0A192F]">{settings.heroMeta}</span>
        <span className="font-dm font-bold text-base md:text-lg text-[#0A192F]">{settings.recipientName}.</span>
      </div>

      {/* Sticky Header */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center pb-[20vh] px-6 z-0 overflow-hidden">
        
        {/* Animated Hand-Drawn Vector Accessories (No AI-slop) */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none mt-[-10vh]">
           {/* Ribbon 1 - Center Left */}
           <svg 
            className="absolute top-[35%] left-[20%] w-24 h-24 text-[#FF0055] opacity-90 animate-float" 
            style={{ animationDelay: '0s', animationDuration: '4s' }}
            viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
           >
             <path d="M10 50 Q 30 10, 50 50 T 90 50" />
           </svg>
           {/* Ribbon 2 - Top Right */}
           <svg 
            className="absolute top-[20%] right-[15%] w-16 h-16 text-[#FFE600] opacity-90 animate-float" 
            style={{ animationDelay: '1.5s', animationDuration: '5s' }}
            viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"
           >
             <path d="M10 90 Q 50 10, 90 90" />
           </svg>
           {/* Ribbon 3 - Center Right */}
           <svg 
            className="absolute top-[45%] right-[25%] w-20 h-20 text-[#7B2CBF] opacity-90 animate-float" 
            style={{ animationDelay: '0.8s', animationDuration: '4.5s' }}
            viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
           >
             <path d="M10 20 C 50 100, 70 -20, 90 80" />
           </svg>
           {/* Confetti Dots & Stars */}
           <circle cx="20" cy="20" r="8" fill="#FF6B00" className="absolute top-[30%] left-[30%] opacity-90 animate-float" style={{ animationDelay: '0.5s' }} />
           <circle cx="20" cy="20" r="5" fill="#FFE600" className="absolute top-[55%] left-[10%] opacity-90 animate-float" style={{ animationDelay: '1.2s' }} />
           <circle cx="20" cy="20" r="6" fill="#FF0055" className="absolute top-[15%] right-[30%] opacity-90 animate-float" style={{ animationDelay: '2.1s' }} />
           <path d="M0,0 L10,10 M10,0 L0,10" stroke="#FF6B00" strokeWidth="3" className="absolute top-[40%] right-[10%] w-6 h-6 opacity-90 animate-float" style={{ animationDelay: '1.8s' }} />
        </div>

        <h2 className="font-instrument text-5xl md:text-6xl lg:text-[4.5rem] text-[#0A192F] text-center uppercase tracking-tight relative z-10 drop-shadow-sm mt-[-10vh] whitespace-pre-line">
          {settings.eightMonthsTitle}
        </h2>
      </div>
      
      {/* Scrollable Sticky Cards Container */}
      <div className="relative z-20 max-w-lg mx-auto px-6 mt-[-40vh]">
        {memories.map((memory, index) => (
          <div 
            key={index}
            className={`sticky transition-transform duration-500 ease-out`}
            style={{ 
              top: `calc(120px + ${index * 20}px)`,
              marginTop: index > 0 ? '50vh' : '0vh',
            }}
          >
            {/* Connector Line */}
            {index > 0 && (
              <div className="absolute left-1/2 -top-[15vh] w-[1.5px] h-[15vh] bg-[#0A192F] opacity-50 transform -translate-x-1/2"></div>
            )}
            
            {/* The Card */}
            <div className="border-[1.5px] border-[#0A192F] bg-[#FFF4D0] rounded-[16px] p-6 md:p-8 shadow-[0_8px_24px_rgba(10,25,47,0.12)] relative z-20 transform origin-top hover:scale-[1.01] transition-transform">
              <div className="flex items-baseline gap-3 mb-6 pb-4 border-b border-[#0A192F]/20">
                <span className="font-instrument text-[#FF6B35] text-2xl md:text-3xl">
                  {memory.order < 10 ? `0${memory.order}` : memory.order}
                </span>
                <h3 className="font-instrument text-2xl md:text-3xl text-[#0A192F] tracking-tight">{memory.title}</h3>
              </div>
              <div className="flex flex-row gap-5 md:gap-6">
                <div className="w-[100px] h-[120px] md:w-[120px] md:h-[150px] shrink-0 bg-[#0A192F]/5 rounded-[10px] flex items-center justify-center border border-[#0A192F]/20 overflow-hidden relative">
                   {memory.photoUrl ? (
                     // eslint-disable-next-line @next/next/no-img-element
                     <img
                        src={memory.photoUrl}
                        alt={memory.title}
                        className="w-full h-full object-cover saturate-110"
                     />
                   ) : (
                     <span className="font-manrope text-[9px] text-[#0A192F]/50 text-center px-2">
                       [FOTO]
                     </span>
                   )}
                </div>
                <div className="flex-1 flex items-center">
                  <p className="font-manrope text-sm md:text-base text-[#0A192F] opacity-90 leading-relaxed">
                    {memory.story}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
