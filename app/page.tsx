import { getSettings, getMemories, getThings } from '@/lib/content';
import { OpeningSection } from '@/components/sections/OpeningSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroductionSection } from '@/components/sections/IntroductionSection';
import { EightMonthsSection } from '@/components/sections/EightMonthsSection';
import { MemoryHorizontalScrollSection } from '@/components/sections/MemoryHorizontalScrollSection';
import { ThingsThatFeelLikeBebeSection } from '@/components/sections/ThingsThatFeelLikeBebeSection';
import { TwentyThingsSection } from '@/components/sections/TwentyThingsSection';
import { VideoSection } from '@/components/sections/VideoSection';
import { LittleThingsSection } from '@/components/sections/LittleThingsSection';
import { LetterSection } from '@/components/sections/LetterSection';
import { FinalSurpriseSection } from '@/components/sections/FinalSurpriseSection';

export default async function Home() {
  const settings = await getSettings();
  const memories = await getMemories();
  const things = await getThings();
  
  return (
    <main className="bg-cream selection:bg-blue-soft selection:text-navy">
      <OpeningSection />
      
      <div className="relative z-10 bg-cream">
        <HeroSection settings={settings} />
        <IntroductionSection />
        <EightMonthsSection memories={memories} />
        <MemoryHorizontalScrollSection />
        <ThingsThatFeelLikeBebeSection />
        <TwentyThingsSection things={things} />
        <VideoSection />
        <LittleThingsSection />
        <LetterSection letterText={settings.letter} />
        <FinalSurpriseSection />
      </div>
    </main>
  );
}
