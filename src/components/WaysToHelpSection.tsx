import React, { useState } from 'react';
import { ArrowRight, Check, HandHeart, HeartHandshake, Share2, Users } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import type { HelperRole } from '../types';

interface WaysToHelpProps {
  copy: CopyBundle['waysToHelp'];
  selectedRole: HelperRole;
  onSelectRole: (role: HelperRole) => void;
  onProceedToContact: (role: HelperRole, topic: string) => void;
}

export function WaysToHelpSection({
  copy,
  selectedRole,
  onSelectRole,
  onProceedToContact,
}: WaysToHelpProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3500);
    }
  };

  const getCardIcon = (id: string) => {
    switch (id) {
      case 'give':
        return <HandHeart className="h-6 w-6 text-[#C9503A]" aria-hidden="true" />;
      case 'partner':
        return <HeartHandshake className="h-6 w-6 text-[#0F2A4A]" aria-hidden="true" />;
      case 'volunteer':
        return <Users className="h-6 w-6 text-[#6B8F71]" aria-hidden="true" />;
      default:
        return <Share2 className="h-6 w-6 text-[#0F2A4A]" aria-hidden="true" />;
    }
  };

  const activeOutcome = copy.roles[selectedRole];
  const roleKeys: HelperRole[] = ['individual', 'company', 'volunteer'];

  return (
    <section id="ways-to-help" className="scroll-mt-20 bg-[#DCE9F7] py-14 sm:py-20">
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

        {/* 4 Ways Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.cards.map((card) => (
            <div
              key={card.id}
              className="hc-border flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF8EC]">
                  {getCardIcon(card.id)}
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-[#0F2A4A]">
                  {card.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#1B1B1F]">
                  {card.description}
                </p>
              </div>

              <div className="mt-6">
                {card.isShare ? (
                  <>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#0F2A4A]/20 bg-[#FFF8EC] px-4 py-2 text-sm font-bold text-[#0F2A4A] hover:bg-[#F4B400] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>{copy.shareCopied}</span>
                        </>
                      ) : (
                        <span>{card.actionLabel}</span>
                      )}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const role = card.role ?? 'individual';
                      onSelectRole(role);
                      onProceedToContact(role, copy.roles[role].topicValue);
                    }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0F2A4A] px-4 py-2 text-sm font-bold text-[#FFF8EC] hover:bg-[#193d68] transition-colors cursor-pointer"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive 3-step selector */}
        <div className="hc-border mt-10 rounded-[2rem] bg-white p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
                {copy.selectorTitle}
              </h3>
              <p className="mt-2 text-base text-[#1B1B1F] leading-relaxed">
                {copy.selectorSubtitle}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label={copy.selectorTitle}
                className="grid grid-cols-1 gap-2 sm:grid-cols-3 rounded-2xl bg-[#FFF8EC] p-2"
              >
                {roleKeys.map((roleKey, index) => {
                  const active = selectedRole === roleKey;
                  return (
                    <button
                      key={roleKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectRole(roleKey)}
                      className={`min-h-[48px] rounded-xl px-4 py-2.5 text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0F2A4A] text-[#FFF8EC] shadow-sm'
                          : 'text-[#0F2A4A] hover:bg-[#DCE9F7]/60'
                      }`}
                    >
                      0{index + 1}. {copy.roles[roleKey].label}
                    </button>
                  );
                })}
              </div>

              <div
                aria-live="polite"
                className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#0F2A4A]/10 bg-[#FFF8EC]/70 p-5"
              >
                <p className="text-base font-medium text-[#0F2A4A]">
                  {activeOutcome.stepNote}
                </p>
                <button
                  type="button"
                  onClick={() => onProceedToContact(selectedRole, activeOutcome.topicValue)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F4B400] px-6 py-2.5 text-sm sm:text-base font-bold text-[#0F2A4A] shadow-sm hover:bg-[#ffc629] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{activeOutcome.ctaText}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
