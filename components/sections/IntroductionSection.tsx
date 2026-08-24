import { TextReveal } from '@/components/interaction/TextReveal';

export function IntroductionSection() {
  return (
    <section 
      className="relative px-6 md:px-12 lg:px-24 py-32 flex flex-col mx-auto overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, #FF5E3A 0%, #E63917 100%)',
      }}
    >
      {/* Hand-Drawn Vector Accessories Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Top-Right Negative Space */}
        <svg className="absolute top-[10%] right-[15%] w-16 h-16 text-[#FFEA00] opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Sparkle/Star Doodle */}
          <path d="M50 10 C 50 40, 70 50, 90 50 C 70 50, 50 60, 50 90 C 50 60, 30 50, 10 50 C 30 50, 50 40, 50 10 Z" />
        </svg>
        <svg className="absolute top-[18%] right-[5%] w-24 h-24 text-[#2DD4BF] opacity-80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
           {/* Wavy Ribbon Curlicue */}
           <path d="M10 50 Q 30 10, 50 50 T 90 50" />
        </svg>
        <circle cx="85" cy="30" r="4" fill="#FFFFFF" className="absolute top-[25%] right-[20%] opacity-90" />
        <circle cx="20" cy="20" r="3" fill="#2563EB" className="absolute top-[15%] right-[25%] opacity-90" />
        <path d="M0,0 L10,10 M10,0 L0,10" stroke="#FFEA00" strokeWidth="2" className="absolute top-[5%] right-[10%] w-4 h-4 opacity-80" />

        {/* Bottom-Left Negative Space */}
        <svg className="absolute bottom-[10%] left-[10%] w-20 h-20 text-[#FFFFFF] opacity-70" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Organic Leaf/Drop Doodle */}
          <path d="M50 10 C 80 40, 80 80, 50 90 C 20 80, 20 40, 50 10 Z" />
        </svg>
        <svg className="absolute bottom-[15%] left-[20%] w-32 h-16 text-[#2563EB] opacity-80" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
           {/* Long Ribbon Loop */}
           <path d="M10 25 C 30 -10, 70 60, 90 25" />
        </svg>
        <circle cx="30" cy="80" r="5" fill="#FFEA00" className="absolute bottom-[25%] left-[5%] opacity-90" />
        <circle cx="50" cy="60" r="3" fill="#2DD4BF" className="absolute bottom-[5%] left-[15%] opacity-90" />
      </div>

      <div className="relative z-10 max-w-2xl">
        <TextReveal>
          <div className="mb-10 text-left">
            {/* Kept the bullet style but matched user's metadata request for '04' */}
            <span className="font-dm text-[#FFE600] text-lg md:text-xl block mb-2 tracking-wider">04</span>
            <h2 className="font-instrument text-4xl md:text-5xl lg:text-[3.5rem] text-[#0D1B2A] uppercase tracking-tight leading-none">
              INTRODUCTION
            </h2>
          </div>
        </TextReveal>
        
        <TextReveal delay={200}>
          <div className="font-manrope text-[14px] md:text-[15px] text-[#0D1B2A] leading-[1.6] max-w-lg">
            <p className="mb-4">
              Someone made this for me. A dedicated space curated thoughtfully to capture the essence of our journey. 
              This isn&apos;t just a collection of photos; it&apos;s a digital archive of moments, feelings, and the little things 
              that often go unnoticed.
            </p>
            <p>
              As you scroll through, take your time. Each piece was placed with intention, meant to reflect the warmth, 
              the laughter, and the quiet comfort of being together.
            </p>
          </div>
        </TextReveal>
      </div>
    </section>
  );
}
