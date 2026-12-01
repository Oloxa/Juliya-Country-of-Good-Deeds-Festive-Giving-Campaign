import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import { HeartCommunityVisual, WaveDivider } from './Illustrations';

interface MeetJuliyaProps {
  copy: CopyBundle['meetJuliya'];
  heartAlt: string;
}

export function MeetJuliyaSection({ copy, heartAlt }: MeetJuliyaProps) {
  return (
    <section id="about" className="scroll-mt-20 bg-[#DCE9F7] pt-10 sm:pt-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Heart mask visual + Careloop-inspired large numeral card */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            <HeartCommunityVisual label={heartAlt} />

            <div className="hc-border w-full max-w-[360px] rounded-3xl bg-white p-6 text-center shadow-sm">
              <p className="font-display text-5xl sm:text-6xl font-bold text-[#0F2A4A] tabular-nums leading-none">
                {copy.numeralValue}
              </p>
              <p className="mt-2 text-base font-semibold text-[#1B1B1F]">
                {copy.numeralCaption}
              </p>
            </div>
          </div>

          {/* Right: Profile Card with verbatim About, Experience, Education */}
          <div className="lg:col-span-7">
            <div className="hc-border rounded-[2rem] bg-white p-6 sm:p-10 shadow-sm">
              <p className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#C9503A]">
                {copy.kicker}
              </p>

              <h2 className="font-display mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-tight text-[#0F2A4A]">
                {copy.heading}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-base font-semibold text-[#0F2A4A]">
                <span>{copy.role}</span>
                <span aria-hidden="true" className="text-[#0F2A4A]/40">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#1B1B1F]">
                  <MapPin className="h-4 w-4 text-[#C9503A]" aria-hidden="true" />
                  {copy.location}
                </span>
              </div>

              <p className="mt-5 rounded-2xl bg-[#FFF8EC] px-5 py-4 text-base sm:text-lg font-semibold text-[#0F2A4A] leading-relaxed">
                “{copy.bannerQuote}”
              </p>

              <p className="prose-measure mt-6 text-base sm:text-lg leading-relaxed text-[#1B1B1F]">
                {copy.aboutText}
              </p>

              <div className="mt-6 border-t border-[#0F2A4A]/10 pt-6 space-y-4">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F2A4A]">
                    {copy.experienceLabel}
                  </h3>
                  <p className="prose-measure mt-1.5 text-base leading-relaxed text-[#1B1B1F]">
                    {copy.experienceText}
                  </p>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-[#0F2A4A]" aria-hidden="true" />
                  <div>
                    <span className="text-sm font-bold text-[#0F2A4A]">
                      {copy.educationLabel}:{' '}
                    </span>
                    <span className="text-base font-medium text-[#1B1B1F]">
                      {copy.educationValue}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <WaveDivider fill="#FFF8EC" />
      </div>
    </section>
  );
}
