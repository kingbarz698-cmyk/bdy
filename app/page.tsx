import { getSettings, getMemories, getThings, getGallery, getMoodboard } from '@/lib/content';
import { OpeningSection } from '@/components/sections/OpeningSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroductionSection } from '@/components/sections/IntroductionSection';
import { EightMonthsSection } from '@/components/sections/EightMonthsSection';
import { MemoryHorizontalScrollSection } from '@/components/sections/MemoryHorizontalScrollSection';
import { ThingsThatFeelLikeBebeSection } from '@/components/sections/ThingsThatFeelLikeBebeSection';
import { TwentyThingsSection } from '@/components/sections/TwentyThingsSection';
import { VideoSection } from '@/components/sections/VideoSection';
import { LittleThingsSection } from '@/components/sections/LittleThingsSection';
import { FinalSurpriseSection } from '@/components/sections/FinalSurpriseSection';

// Always fetch fresh content from Firestore on every request — without
// this, Next.js prerenders the page once at build time and admin panel
// edits won't show up on the live site until the next deploy.
export const dynamic = 'force-dynamic';

export default async function Home() {
  const [settings, memories, things, gallery, moodboard] = await Promise.all([
    getSettings(),
    getMemories(),
    getThings(),
    getGallery(),
    getMoodboard(),
  ]);

  return (
    <main className="bg-cream selection:bg-blue-soft selection:text-navy">
      <OpeningSection settings={settings} memories={memories} />
      
      <div className="relative z-10 bg-cream">
        <HeroSection settings={settings} />
        <IntroductionSection settings={settings} />
        <EightMonthsSection memories={memories} settings={settings} />
        <MemoryHorizontalScrollSection gallery={gallery} settings={settings} />
        <ThingsThatFeelLikeBebeSection moodboard={moodboard} settings={settings} />
        <TwentyThingsSection things={things} settings={settings} />
        <VideoSection settings={settings} />
        <LittleThingsSection settings={settings} />
        <FinalSurpriseSection
          letterText={settings.letter}
          letterClosing={settings.letterClosing}
          finalPhotoUrl={settings.finalPhotoUrl}
          title={settings.finalSurpriseTitle}
          recipientName={settings.recipientName}
          age={settings.age}
          finalMessage={settings.finalMessage}
        />
      </div>
    </main>
  );
}
