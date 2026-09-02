'use client';
import { useState } from 'react';
import { TextReveal } from '@/components/interaction/TextReveal';
import { ImageReveal } from '@/components/interaction/ImageReveal';
import { FloatingAccents } from '@/components/decoration/FloatingAccents';
import { Settings } from '@/lib/content';

function getYouTubeEmbedUrl(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const match = url.match(p);
    if (match) return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
  }
  return null;
}

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(url) || url.includes('storage.googleapis.com');
}

export function VideoSection({ settings }: { settings: Settings }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoUrl = settings.videoUrl?.trim();
  const youTubeEmbedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;
  const isDirectFile = videoUrl ? isDirectVideoFile(videoUrl) : false;

  return (
    <section 
      className="relative px-6 py-24 mx-auto overflow-hidden flex flex-col"
      style={{
        background: 'radial-gradient(circle at center, #6EE7B7 0%, #2DD4BF 100%)',
      }}
    >
      <FloatingAccents tone="onDark" layout={4} />

      {/* Sticky Header */}
      <div className="sticky top-4 z-20 md:px-12 lg:px-24 mb-10 w-full max-w-xl mx-auto text-left">
        <TextReveal>
          <h2 className="font-instrument text-[36px] md:text-5xl lg:text-6xl text-[#0F172A] uppercase tracking-tight leading-[1.05] whitespace-pre-line">
            {settings.videoTitle}
          </h2>
        </TextReveal>
      </div>

      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        {/* Video / Thumbnail */}
        <ImageReveal delay={100} className="w-full mb-10">
          <div className="w-full aspect-[16/10] bg-white rounded-[16px] overflow-hidden relative shadow-lg">
            {isPlaying && videoUrl ? (
              youTubeEmbedUrl ? (
                <iframe
                  src={youTubeEmbedUrl}
                  title={settings.videoTitle}
                  className="w-full h-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                // eslint-disable-next-line jsx-a11y/media-has-caption
                <video
                  src={videoUrl}
                  poster={settings.videoPoster}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                />
              )
            ) : settings.videoPoster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.videoPoster}
                alt="Video thumbnail"
                className="w-full h-full object-cover saturate-110"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#0F172A]/5">
                <span className="font-manrope text-[11px] text-[#0F172A]/50 text-center px-6">
                  [THUMBNAIL — belum diunggah]
                </span>
              </div>
            )}
          </div>
        </ImageReveal>

        {/* Play Button with Multi-Border Continuous Pulse Animation */}
        {!isPlaying && (
          <div className="w-full max-w-xs mb-8 flex justify-center animate-[bounce_1s_ease-out_0.2s]">
            <TextReveal delay={200}>
              <div 
                className="p-[3px] rounded-full relative group cursor-pointer"
                style={{
                  background: 'linear-gradient(90deg, #0D9488 50%, #FB7185 50%)',
                  animation: 'pulse 3s cubic-bezier(0.4, 0, 0.2, 1) infinite'
                }}
              >
                <button
                  onClick={() => videoUrl && setIsPlaying(true)}
                  disabled={!videoUrl}
                  className="w-full min-w-[240px] py-4 rounded-full bg-[#FFFBEB] text-[#0F172A] font-manrope font-bold text-[14px] tracking-[0.08em] uppercase transition-transform duration-300 group-hover:scale-[0.98] flex items-center justify-center gap-2 shadow-sm border border-transparent group-hover:border-[#0F172A]/10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {videoUrl ? 'PLAY' : 'BELUM ADA VIDEO'} {videoUrl && <span className="text-[12px] leading-none mb-[1px]">▷</span>}
                </button>
              </div>
            </TextReveal>
          </div>
        )}

        {/* Caption */}
        <TextReveal delay={300}>
          <p className="font-manrope text-[12px] text-[#1E293B] opacity-80 leading-[1.5] text-center max-w-sm px-4">
            {settings.videoCaption}
          </p>
        </TextReveal>
      </div>

    </section>
  );
}
