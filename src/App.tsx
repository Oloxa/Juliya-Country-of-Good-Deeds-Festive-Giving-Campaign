/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { ContactAndFooter } from './components/ContactAndFooter';
import { FestiveMomentSection } from './components/FestiveMomentSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LinkedInCarousel } from './components/LinkedInCarousel';
import { MeetJuliyaSection } from './components/MeetJuliyaSection';
import { StickyGiveBar } from './components/StickyGiveBar';
import { TransparencyAndFaqSection } from './components/TransparencyAndFaqSection';
import { WaysToHelpSection } from './components/WaysToHelpSection';
import { WhoWeHelpSection } from './components/WhoWeHelpSection';
import { COPY } from './i18n/content';
import type { AccessibilityState, HelperRole, Lang } from './types';
import {
  clampFontScale,
  FONT_SCALE_STEP,
  getA11yRootClasses,
  getStoredA11yState,
  getStoredLang,
  setStoredA11yState,
  setStoredLang,
} from './utils/campaignLogic';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => getStoredLang());
  const [a11y, setA11y] = useState<AccessibilityState>(() => getStoredA11yState());
  const [selectedRole, setSelectedRole] = useState<HelperRole>('individual');
  const [contactTopic, setContactTopic] = useState<string>(
    () => COPY[getStoredLang()].waysToHelp.roles.individual.topicValue,
  );

  const copy = COPY[lang];

  // Sync <html lang> and accessibility classes/CSS scale
  useEffect(() => {
    document.documentElement.lang = lang === 'uk' ? 'uk' : 'en';
    setStoredLang(lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-scale', String(a11y.fontScale));
    root.classList.remove('a11y-high-contrast', 'a11y-readable-font', 'a11y-pause-motion');
    for (const cls of getA11yRootClasses(a11y)) {
      root.classList.add(cls);
    }
    setStoredA11yState(a11y);
  }, [a11y]);

  const handleSwitchLang = (next: Lang) => {
    if (next === lang) return;
    const currentScrollY = window.scrollY;
    setLang(next);
    setContactTopic(COPY[next].waysToHelp.roles[selectedRole].topicValue);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: currentScrollY, behavior: 'instant' as ScrollBehavior });
    });
  };

  const scrollToContactWith = (role: HelperRole, topic: string) => {
    setSelectedRole(role);
    setContactTopic(topic);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: a11y.pauseMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8EC] text-[#1B1B1F]">
      <AccessibilityToolbar
        copy={copy.a11y}
        state={a11y}
        onDecreaseFont={() =>
          setA11y((prev) => ({
            ...prev,
            fontScale: clampFontScale(prev.fontScale - FONT_SCALE_STEP),
          }))
        }
        onIncreaseFont={() =>
          setA11y((prev) => ({
            ...prev,
            fontScale: clampFontScale(prev.fontScale + FONT_SCALE_STEP),
          }))
        }
        onToggleHighContrast={() =>
          setA11y((prev) => ({ ...prev, highContrast: !prev.highContrast }))
        }
        onToggleReadableFont={() =>
          setA11y((prev) => ({ ...prev, readableFont: !prev.readableFont }))
        }
        onTogglePauseMotion={() =>
          setA11y((prev) => ({ ...prev, pauseMotion: !prev.pauseMotion }))
        }
        onReset={() =>
          setA11y({
            fontScale: 1,
            highContrast: false,
            readableFont: false,
            pauseMotion: false,
          })
        }
      />

      <Header
        lang={lang}
        copy={copy.header}
        onSwitchLang={handleSwitchLang}
        onGiveClick={() =>
          scrollToContactWith('individual', copy.waysToHelp.roles.individual.topicValue)
        }
      />

      <main id="main-content">
        <HeroSection
          copy={copy.hero}
          pauseMotion={a11y.pauseMotion}
          onGiveClick={() =>
            scrollToContactWith('individual', copy.waysToHelp.roles.individual.topicValue)
          }
          onPartnerClick={() =>
            scrollToContactWith('company', copy.waysToHelp.roles.company.topicValue)
          }
        />

        <MeetJuliyaSection
          copy={copy.meetJuliya}
          heartAlt={
            lang === 'uk'
              ? 'Ілюстрація теплого серця зі свічкою та домівками Києва'
              : 'Heart-framed illustration of warm candle light over Kyiv homes'
          }
        />

        <WhoWeHelpSection copy={copy.whoWeHelp} />

        <FestiveMomentSection copy={copy.festiveMoment} />

        <WaysToHelpSection
          copy={copy.waysToHelp}
          selectedRole={selectedRole}
          onSelectRole={(role) => {
            setSelectedRole(role);
            setContactTopic(copy.waysToHelp.roles[role].topicValue);
          }}
          onProceedToContact={scrollToContactWith}
        />

        <LinkedInCarousel
          lang={lang}
          copy={copy.feed}
          pauseMotion={a11y.pauseMotion}
        />

        <TransparencyAndFaqSection
          transparency={copy.transparency}
          faq={copy.faq}
          onRequestGivingDetails={(topic) => scrollToContactWith('individual', topic)}
        />

        <ContactAndFooter
          lang={lang}
          contact={copy.contact}
          footer={copy.footer}
          header={copy.header}
          preselectedRole={selectedRole}
          preselectedTopic={contactTopic}
          onSwitchLang={handleSwitchLang}
        />
      </main>

      <StickyGiveBar
        label={copy.header.ctaGive}
        onClick={() =>
          scrollToContactWith('individual', copy.waysToHelp.roles.individual.topicValue)
        }
      />
    </div>
  );
}
