import React from 'react';
import { ArrowRight, HandHeart, HeartHandshake, Sparkles } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import { HeroCapsuleComposition, ScribbleUnderline, WaveDivider } from './Illustrations';

interface HeroSectionProps {
  copy: CopyBundle['hero'];
  pauseMotion: boolean;
  onGiveClick: () => void;
  onPartnerClick: () => void;
}

export function HeroSection({
  copy,
  pauseMotion,
  onGiveClick,
  onPartnerClick,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF8EC] pt-8 sm:pt-12 lg:pt-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Hero Copy */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#0F2A4A]/80">
              {copy.projectHeadline}
            </p>

            <h1 className="font-display mt-4 text-[clamp(2.25rem,4.5vw,3.65rem)] font-bold leading-[1.12] tracking-tight text-[#0F2A4A] [text-wrap:balance]">
              {copy.h1Line1}{' '}
              <span className="relative inline-block">
                <span className="relative z-10">{copy.h1Highlight}</span>
                <ScribbleUnderline className="mt-0.5" />
              </span>{' '}
              {copy.h1Line2}
            </h1>

            <p className="prose-measure mt-6 text-lg sm:text-[1.15rem] leading-relaxed text-[#1B1B1F]">
              {copy.subline}
            </p>

            <p className="font-hand mt-4 text-2xl text-[#C9503A]">
              {copy.handNote}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGiveClick}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F4B400] px-7 py-3 text-base font-bold text-[#0F2A4A] shadow-md hover:bg-[#ffc629] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onPartnerClick}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C9503A] px-7 py-3 text-[19px] font-bold text-white shadow-sm hover:bg-[#b5422e] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{copy.ctaSecondary}</span>
              </button>
            </div>
          </div>

          {/* Slanted Capsule Masks & Drifting Petals */}
          <div className="lg:col-span-6">
            <HeroCapsuleComposition
              caption={copy.portraitCaption}
              pauseMotion={pauseMotion}
            />
          </div>
        </div>

        {/* Trust strip: 3 pillars + 10+ years serving Ukraine */}
        <div className="hc-border mt-10 mb-6 rounded-2xl border border-[#0F2A4A]/12 bg-white/90 px-5 py-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base font-semibold text-[#0F2A4A]">
              <li className="inline-flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-[#C9503A]" aria-hidden="true" />
                <span>{copy.pillars[0]}</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <HandHeart className="h-5 w-5 text-[#6B8F71]" aria-hidden="true" />
                <span>{copy.pillars[1]}</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#F4B400]" aria-hidden="true" />
                <span>{copy.pillars[2]}</span>
              </li>
            </ul>
            <p className="text-sm sm:text-base font-bold text-[#0F2A4A] tabular-nums">
              {copy.yearsBadge}
            </p>
          </div>
        </div>
      </div>

      <WaveDivider fill="#DCE9F7" />
    </section>
  );
}
