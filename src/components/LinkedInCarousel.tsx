import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import { LINKEDIN_POSTS } from '../i18n/content';
import type { Lang } from '../types';
import { getMaxStartIndex, getVisibleSlidesCount, wrapSlideIndex } from '../utils/campaignLogic';

interface LinkedInCarouselProps {
  lang: Lang;
  copy: CopyBundle['feed'];
  pauseMotion: boolean;
}

export function LinkedInCarousel({ lang, copy, pauseMotion }: LinkedInCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState<1 | 2 | 3>(3);
  const [autoplay, setAutoplay] = useState(false);
  const [failedEmbeds, setFailedEmbeds] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => {
      setVisibleCount(getVisibleSlidesCount(window.innerWidth));
    };
    updateCount();
    window.addEventListener('resize', updateCount, { passive: true });
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const totalSlides = LINKEDIN_POSTS.length;
  const maxStart = getMaxStartIndex(totalSlides, visibleCount);
  const clampedStart = Math.min(startIndex, maxStart);

  useEffect(() => {
    if (!autoplay || pauseMotion) return;
    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev >= maxStart ? 0 : prev + 1));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoplay, pauseMotion, maxStart]);

  const goToPrev = () => {
    setStartIndex((prev) => wrapSlideIndex(prev - 1, maxStart + 1));
  };

  const goToNext = () => {
    setStartIndex((prev) => wrapSlideIndex(prev + 1, maxStart + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goToPrev();
      else goToNext();
    }
    touchStartX.current = null;
  };

  const dotCount = maxStart + 1;

  return (
    <section id="feed" className="scroll-mt-20 bg-[#FFF8EC] py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#C9503A]">
              {copy.kicker}
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.85rem)] font-bold leading-tight text-[#0F2A4A]">
              {copy.heading}
            </h2>
            <p className="prose-measure mt-3 text-base sm:text-lg text-[#1B1B1F] leading-relaxed">
              {copy.intro}
            </p>
          </div>

          {/* Highlighted Petryk & Pavlyk intro card */}
          <div className="hc-border rounded-2xl bg-[#DCE9F7] px-5 py-4 lg:max-w-md">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F2A4A]/75">
              {copy.featuredContext}
            </p>
            <p className="font-display mt-1 text-lg font-semibold italic text-[#0F2A4A]">
              {copy.featuredQuote}
            </p>
          </div>
        </div>

        {/* Carousel region */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.heading}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-10 outline-none"
        >
          {/* Controls bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label={copy.prevLabel}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#0F2A4A]/20 bg-white text-[#0F2A4A] shadow-sm hover:bg-[#F4B400] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label={copy.nextLabel}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#0F2A4A]/20 bg-white text-[#0F2A4A] shadow-sm hover:bg-[#F4B400] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setAutoplay((prev) => !prev)}
                aria-pressed={autoplay}
                aria-label={autoplay ? copy.pauseLabel : copy.playLabel}
                className="ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0F2A4A]/20 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#0F2A4A] hover:bg-[#DCE9F7] transition-colors cursor-pointer whitespace-nowrap"
              >
                {autoplay ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.autoplayStatusOn}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.autoplayStatusOff}</span>
                  </>
                )}
              </button>
            </div>

            <div aria-live="polite" className="text-sm font-semibold text-[#0F2A4A]">
              {copy.slideAnnouncement(clampedStart + 1, dotCount)}
            </div>
          </div>

          {/* Visible Slides Grid: 1 on mobile, 2 on tablet, 3 on desktop */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LINKEDIN_POSTS.slice(clampedStart, clampedStart + visibleCount).map((post) => {
              const title = lang === 'uk' ? post.titleUk : post.titleEn;
              const excerpt = lang === 'uk' ? post.excerptUk : post.excerptEn;
              const tag = lang === 'uk' ? post.tagUk : post.tagEn;
              const isFailed = Boolean(failedEmbeds[post.id]);

              return (
                <article
                  key={post.id}
                  className="hc-border mx-auto flex w-full max-w-[504px] flex-col justify-between overflow-hidden rounded-3xl bg-white p-4 shadow-sm"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 px-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#C9503A]">
                        {tag}
                      </span>
                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0F2A4A] underline decoration-[#F4B400] decoration-2 underline-offset-4 hover:text-[#C9503A] whitespace-nowrap"
                      >
                        <span>{copy.fallbackAction}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    {!isFailed ? (
                      <div className="relative overflow-hidden rounded-2xl bg-[#FFF8EC]">
                        <iframe
                          src={post.iframeSrc}
                          height={399}
                          width={504}
                          frameBorder="0"
                          allowFullScreen
                          loading="lazy"
                          title={title}
                          onError={() =>
                            setFailedEmbeds((prev) => ({ ...prev, [post.id]: true }))
                          }
                          className="block w-full rounded-2xl border border-[#0F2A4A]/10"
                          style={{ height: '399px', width: '100%' }}
                        />
                      </div>
                    ) : (
                      <div className="flex h-[399px] flex-col justify-between rounded-2xl border border-[#0F2A4A]/15 bg-[#FFF8EC] p-6">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#0F2A4A]/70">
                            LinkedIn
                          </p>
                          <p className="mt-3 text-base font-medium leading-relaxed text-[#0F2A4A]">
                            {excerpt}
                          </p>
                        </div>
                        <div className="space-y-3">
                          <p className="text-xs text-[#1B1B1F]/75">{copy.fallbackNote}</p>
                          <a
                            href={post.postUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F2A4A] px-5 py-2 text-sm font-bold text-[#FFF8EC] hover:bg-[#193d68]"
                          >
                            <span>{copy.fallbackAction}</span>
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Styled summary footer with direct View on LinkedIn fallback link always accessible */}
                  <div className="mt-3 border-t border-[#0F2A4A]/10 px-1 pt-3">
                    <p className="text-sm text-[#1B1B1F] leading-snug">{excerpt}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dot navigation */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: dotCount }).map((_, idx) => {
              const active = idx === clampedStart;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`${copy.slideAnnouncement(idx + 1, dotCount)}`}
                  aria-current={active ? 'true' : undefined}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-3 rounded-full transition-all ${
                      active ? 'w-8 bg-[#0F2A4A]' : 'w-3 bg-[#0F2A4A]/25 hover:bg-[#0F2A4A]/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
