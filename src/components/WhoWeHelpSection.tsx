import React from 'react';
import type { CopyBundle } from '../i18n/content';
import { BeneficiaryIcon } from './Illustrations';

interface WhoWeHelpProps {
  copy: CopyBundle['whoWeHelp'];
}

interface TileTheme {
  bg: string;
  text: string;
  mutedText: string;
  iconBg: string;
  iconColor: string;
  spanClass: string;
}

const TILE_THEMES: TileTheme[] = [
  {
    bg: 'bg-[#0F2A4A]',
    text: 'text-[#FFF8EC]',
    mutedText: 'text-[#DCE9F7]',
    iconBg: 'bg-[#F4B400]/20',
    iconColor: 'text-[#F4B400]',
    spanClass: 'lg:col-span-3',
  },
  {
    bg: 'bg-[#F4B400]',
    text: 'text-[#0F2A4A]',
    mutedText: 'text-[#0F2A4A]/90',
    iconBg: 'bg-[#0F2A4A]/12',
    iconColor: 'text-[#0F2A4A]',
    spanClass: 'lg:col-span-3',
  },
  {
    bg: 'bg-[#DCE9F7]',
    text: 'text-[#0F2A4A]',
    mutedText: 'text-[#1B1B1F]',
    iconBg: 'bg-white',
    iconColor: 'text-[#C9503A]',
    spanClass: 'lg:col-span-2',
  },
  {
    bg: 'bg-white border border-[#0F2A4A]/12',
    text: 'text-[#0F2A4A]',
    mutedText: 'text-[#1B1B1F]',
    iconBg: 'bg-[#FFF8EC]',
    iconColor: 'text-[#0F2A4A]',
    spanClass: 'lg:col-span-2',
  },
  {
    bg: 'bg-[#C9503A]',
    text: 'text-white',
    mutedText: 'text-[#FFF8EC]',
    iconBg: 'bg-white/15',
    iconColor: 'text-[#FFF8EC]',
    spanClass: 'lg:col-span-2',
  },
  {
    bg: 'bg-[#264631]',
    text: 'text-[#FFF8EC]',
    mutedText: 'text-[#E3EFE5]',
    iconBg: 'bg-[#6B8F71]/35',
    iconColor: 'text-[#F4B400]',
    spanClass: 'lg:col-span-3',
  },
  {
    bg: 'bg-[#F5EEDF] border border-[#0F2A4A]/12',
    text: 'text-[#0F2A4A]',
    mutedText: 'text-[#1B1B1F]',
    iconBg: 'bg-[#6B8F71]/20',
    iconColor: 'text-[#264631]',
    spanClass: 'lg:col-span-3',
  },
];

export function WhoWeHelpSection({ copy }: WhoWeHelpProps) {
  return (
    <section id="who-we-help" className="scroll-mt-20 bg-[#FFF8EC] py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#C9503A]">
            {copy.kicker}
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.85rem)] font-bold leading-tight text-[#0F2A4A] [text-wrap:balance]">
            {copy.heading}
          </h2>
          <p className="prose-measure mt-4 text-base sm:text-lg text-[#1B1B1F] leading-relaxed">
            {copy.intro}
          </p>
        </div>

        {/* 7 Penny-Appeal-inspired rounded colour-block tiles in balanced 2+3+2 rhythm */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {copy.tiles.map((tile, idx) => {
            const theme = TILE_THEMES[idx] ?? TILE_THEMES[0];

            return (
              <article
                key={tile.id}
                tabIndex={0}
                className={`group hc-border relative overflow-hidden rounded-[2rem] p-7 sm:p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 ${theme.bg} ${theme.text} ${theme.spanClass}`}
              >
                <div className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <div
                      className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl ${theme.iconBg} ${theme.iconColor}`}
                    >
                      <BeneficiaryIcon id={tile.id} className="h-7 w-7" />
                    </div>
                    <h3 className="font-display mt-4 text-2xl font-bold leading-snug">
                      {tile.title}
                    </h3>
                    <p className={`mt-2 text-base sm:text-lg leading-relaxed ${theme.mutedText}`}>
                      {tile.sentence}
                    </p>
                  </div>

                  <div
                    className={`pt-3 border-t border-current/15 text-sm font-semibold transition-opacity duration-200 ${theme.mutedText} opacity-85 group-hover:opacity-100 group-focus-within:opacity-100`}
                  >
                    {tile.revealNote}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
