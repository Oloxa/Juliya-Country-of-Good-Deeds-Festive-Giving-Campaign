import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import { WaveDivider } from './Illustrations';

interface TransparencyAndFaqProps {
  transparency: CopyBundle['transparency'];
  faq: CopyBundle['faq'];
  onRequestGivingDetails: (topic: string) => void;
}

export function TransparencyAndFaqSection({
  transparency,
  faq,
  onRequestGivingDetails,
}: TransparencyAndFaqProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 7. How Your Gift Reaches People */}
      <section id="transparency" className="bg-[#0F2A4A] pt-14 pb-16 text-[#FFF8EC] sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#F4B400]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{transparency.kicker}</span>
              </p>
              <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.85rem)] font-bold leading-tight text-[#FFF8EC] [text-wrap:balance]">
                {transparency.heading}
              </h2>
              <p className="prose-measure mt-4 text-base sm:text-lg text-[#DCE9F7] leading-relaxed">
                {transparency.intro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onRequestGivingDetails(transparency.topicValue)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F4B400] px-7 py-3 text-base font-bold text-[#0F2A4A] shadow-md hover:bg-[#ffc629] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>{transparency.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {transparency.steps.map((step) => (
              <div
                key={step.number}
                className="hc-border rounded-3xl border border-white/15 bg-white/5 p-7"
              >
                <p className="font-display text-4xl font-bold text-[#F4B400] tabular-nums">
                  {step.number}
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold text-[#FFF8EC]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#DCE9F7]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#0F2A4A]">
        <WaveDivider fill="#FFF8EC" />
      </div>

      {/* 8. Accessible FAQ Accordion */}
      <section id="faq" className="bg-[#FFF8EC] py-14 sm:py-20">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#C9503A]">
              {faq.kicker}
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-tight text-[#0F2A4A] [text-wrap:balance]">
              {faq.heading}
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faq.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-button-${idx}`;

              return (
                <div
                  key={item.question}
                  className="hc-border overflow-hidden rounded-2xl border border-[#0F2A4A]/12 bg-white shadow-sm"
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className={`flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base sm:text-lg font-bold transition-colors cursor-pointer ${
                        isOpen
                          ? 'bg-[#0F2A4A] text-[#FFF8EC]'
                          : 'text-[#0F2A4A] hover:bg-[#DCE9F7]/45'
                      }`}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F4B400]' : 'text-[#0F2A4A]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    hidden={!isOpen}
                    className="px-6 py-5 text-base leading-relaxed text-[#1B1B1F]"
                  >
                    <p className="prose-measure">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
