import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import type { Lang } from '../types';

interface HeaderProps {
  lang: Lang;
  copy: CopyBundle['header'];
  onSwitchLang: (next: Lang) => void;
  onGiveClick: () => void;
}

export function Header({ lang, copy, onSwitchLang, onGiveClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#about', label: copy.navAbout },
    { href: '#who-we-help', label: copy.navHelp },
    { href: '#festive-moment', label: copy.navStory },
    { href: '#ways-to-help', label: copy.navWays },
    { href: '#feed', label: copy.navFeed },
    { href: '#contact', label: copy.navContact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F2A4A]/10 bg-[#FFF8EC]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F2A4A] whitespace-nowrap shrink-0"
        >
          Країна добрих справ
        </a>

        {/* Zone 2: Clean anchor nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-5 text-[15px] font-medium text-[#1B1B1F]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1.5 text-[#0F2A4A]/85 hover:text-[#0F2A4A] hover:underline underline-offset-4 decoration-[#F4B400] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switch + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={copy.langLabel}
            className="inline-flex items-center rounded-lg border border-[#0F2A4A]/20 bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => onSwitchLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#0F2A4A] text-[#FFF8EC]'
                  : 'text-[#0F2A4A] hover:bg-[#DCE9F7]/60'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onSwitchLang('uk')}
              aria-pressed={lang === 'uk'}
              className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'uk'
                  ? 'bg-[#0F2A4A] text-[#FFF8EC]'
                  : 'text-[#0F2A4A] hover:bg-[#DCE9F7]/60'
              }`}
            >
              UA
            </button>
          </div>

          <button
            type="button"
            onClick={onGiveClick}
            className="hidden md:inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#F4B400] px-5 py-2 text-sm font-bold text-[#0F2A4A] shadow-sm hover:bg-[#ffc629] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copy.ctaGive}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#0F2A4A]/15 text-[#0F2A4A] hover:bg-[#DCE9F7]/50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#0F2A4A]/10 bg-[#FFF8EC] px-4 pb-4 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold text-[#0F2A4A] hover:bg-[#DCE9F7]/60"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGiveClick();
            }}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#F4B400] px-5 py-2.5 text-base font-bold text-[#0F2A4A]"
          >
            {copy.ctaGive}
          </button>
        </nav>
      )}
    </header>
  );
}
