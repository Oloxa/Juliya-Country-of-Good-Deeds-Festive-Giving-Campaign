import React, { useState } from 'react';
import { Film, Play, X } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import { CandleOfKindness } from './Illustrations';

interface FestiveMomentProps {
  copy: CopyBundle['festiveMoment'];
  videoSrc?: string;
}

export function FestiveMomentSection({ copy, videoSrc }: FestiveMomentProps) {
  const [playerOpen, setPlayerOpen] = useState(false);
  const [candleLit, setCandleLit] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const isYouTube = Boolean(videoSrc && (videoSrc.includes('youtube.com') || videoSrc.includes('youtu.be')));

  return (
    <section id="festive-moment" className="scroll-mt-20 bg-[#FFF8EC]">
      {/* Poster-style full-width statement band (inspired by Freedom From Hunger Day poster) */}
      <div className="poster-gradient relative overflow-hidden py-16 sm:py-24 text-[#FFF8EC]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#F4B400]">
            {copy.posterKicker}
          </p>
          <h2 className="font-display mx-auto mt-4 max-w-5xl text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[1.02] tracking-tight uppercase text-[#FFF8EC] [text-wrap:balance]">
            {copy.posterHeadline}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#FFF8EC]/95">
            {copy.posterSubline}
          </p>
        </div>
      </div>

      {/* Story film slot + Light a candle of kindness */}
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Story & Video Slot */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#C9503A]">
              {copy.storyKicker}
            </p>
            <h3 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-[#0F2A4A]">
              {copy.storyHeading}
            </h3>
            <p className="prose-measure mt-4 text-base sm:text-lg leading-relaxed text-[#1B1B1F]">
              {copy.storyParagraph}
            </p>

            {/* Accessible Video Frame Slot (MP4 or YouTube embed ready) */}
            <figure className="mt-7">
              <div className="hc-border relative aspect-video w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#091B32] via-[#0F2A4A] to-[#6D4B09] shadow-xl">
                {!playerOpen ? (
                  <>
                    {!posterFailed && (
                      <img
                        src="/src/assets/images/festive_story_poster_1796092514880.jpg"
                        alt={copy.videoCaption}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() => setPosterFailed(true)}
                        className="h-full w-full object-cover object-center"
                      />
                    )}

                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#091B32]/80 via-[#0F2A4A]/35 to-transparent p-6 text-center">
                      <button
                        type="button"
                        onClick={() => setPlayerOpen(true)}
                        aria-label={copy.videoPlayLabel}
                        className="group flex h-20 w-20 items-center justify-center rounded-full bg-[#F4B400] text-[#0F2A4A] shadow-2xl transition-transform duration-200 hover:scale-105 cursor-pointer"
                      >
                        <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
                      </button>
                      <p className="mt-4 rounded-full bg-[#0F2A4A]/90 px-4 py-1.5 text-sm font-semibold text-[#FFF8EC]">
                        {copy.videoCaption}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#091B32] p-6 text-center text-[#FFF8EC]">
                    <button
                      type="button"
                      onClick={() => setPlayerOpen(false)}
                      aria-label={copy.videoCloseLabel}
                      className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>

                    {videoSrc ? (
                      isYouTube ? (
                        <iframe
                          src={videoSrc}
                          title={copy.storyHeading}
                          className="h-full w-full rounded-2xl"
                          allow="autoplay; encrypted-media; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video controls className="h-full w-full rounded-2xl" preload="metadata">
                          <source src={videoSrc} type="video/mp4" />
                          <track
                            kind="captions"
                            srcLang="en"
                            label="English captions"
                            default
                          />
                        </video>
                      )
                    ) : (
                      <div className="max-w-md space-y-3">
                        <Film className="mx-auto h-10 w-10 text-[#F4B400]" aria-hidden="true" />
                        <h4 className="font-display text-2xl font-bold text-[#FFF8EC]">
                          {copy.videoComingSoonTitle}
                        </h4>
                        <p className="text-sm sm:text-base text-[#DCE9F7] leading-relaxed">
                          {copy.videoComingSoonText}
                        </p>
                        <p className="text-xs font-semibold tracking-wide uppercase text-[#F4B400]">
                          {copy.videoTrackLabel}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <figcaption className="mt-3 text-sm font-medium text-[#0F2A4A]/80">
                {copy.videoCaption}
              </figcaption>
            </figure>
          </div>

          {/* Right column: Light a candle of kindness */}
          <div className="lg:col-span-5 lg:mt-16">
            <CandleOfKindness
              lit={candleLit}
              onToggle={() => setCandleLit((prev) => !prev)}
              heading={copy.candleHeading}
              prompt={copy.candlePrompt}
              buttonOff={copy.candleButtonOff}
              buttonOn={copy.candleButtonOn}
              thankYou={copy.candleThankYou}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
