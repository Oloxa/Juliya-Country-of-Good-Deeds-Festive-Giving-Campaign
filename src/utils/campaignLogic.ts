import type { AccessibilityState, ContactFormErrors, ContactFormValues, HelperRole, Lang } from '../types';

const LANG_STORAGE_KEY = 'kds_campaign_lang';
const A11Y_STORAGE_KEY = 'kds_campaign_a11y';

export const MIN_FONT_SCALE = 0.9;
export const MAX_FONT_SCALE = 1.3;
export const FONT_SCALE_STEP = 0.1;

export function getStoredLang(): Lang {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'uk') {
        return saved;
      }
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

export function setStoredLang(lang: Lang): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
  } catch {
    // Ignore storage access errors
  }
}

export function clampFontScale(scale: number): number {
  const rounded = Math.round(scale * 10) / 10;
  return Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, rounded));
}

export function getStoredA11yState(): AccessibilityState {
  const defaults: AccessibilityState = {
    fontScale: 1,
    highContrast: false,
    readableFont: false,
    pauseMotion: false,
  };
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw) as Partial<AccessibilityState>;
      return {
        fontScale: typeof parsed.fontScale === 'number' ? clampFontScale(parsed.fontScale) : 1,
        highContrast: Boolean(parsed.highContrast),
        readableFont: Boolean(parsed.readableFont),
        pauseMotion: Boolean(parsed.pauseMotion),
      };
    }
  } catch {
    // Ignore malformed JSON or storage restrictions
  }
  return defaults;
}

export function setStoredA11yState(state: AccessibilityState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage access errors
  }
}

export function getA11yRootClasses(state: AccessibilityState): string[] {
  const classes: string[] = [];
  if (state.highContrast) classes.push('a11y-high-contrast');
  if (state.readableFont) classes.push('a11y-readable-font');
  if (state.pauseMotion) classes.push('a11y-pause-motion');
  return classes;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues, lang: Lang): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name =
      lang === 'uk'
        ? 'Будь ласка, введіть ваше ім’я (щонайменше 2 символи).'
        : 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email =
      lang === 'uk'
        ? 'Будь ласка, введіть коректну електронну адресу.'
        : 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message =
      lang === 'uk'
        ? 'Будь ласка, напишіть коротке повідомлення (щонайменше 10 символів).'
        : 'Please write a short message (at least 10 characters).';
  }

  if (!values.consent) {
    errors.consent =
      lang === 'uk'
        ? 'Підтвердіть згоду на відповідь щодо вашого звернення.'
        : 'Please confirm that we may reply to your message.';
  }

  return errors;
}

export function buildMailtoHref(values: ContactFormValues, lang: Lang): string {
  const roleLabels: Record<Lang, Record<HelperRole, string>> = {
    en: {
      individual: 'Individual donor',
      company: 'Corporate partner',
      volunteer: 'Volunteer',
    },
    uk: {
      individual: 'Приватний благодійник',
      company: 'Корпоративний партнер',
      volunteer: 'Волонтер',
    },
  };

  const subjectPrefix =
    lang === 'uk'
      ? 'Звернення: Країна добрих справ'
      : 'Campaign Inquiry: Country of Good Deeds';
  const subject = `${subjectPrefix} — ${roleLabels[lang][values.role]}`;
  const bodyLines = [
    `${lang === 'uk' ? 'Ім’я' : 'Name'}: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `${lang === 'uk' ? 'Роль' : 'Role'}: ${roleLabels[lang][values.role]}`,
    values.topic ? `${lang === 'uk' ? 'Тема' : 'Topic'}: ${values.topic}` : '',
    '',
    values.message.trim(),
  ].filter(Boolean);

  return `mailto:active@marketing.ua?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function wrapSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getVisibleSlidesCount(viewportWidth: number): 1 | 2 | 3 {
  if (viewportWidth >= 1024) return 3;
  if (viewportWidth >= 768) return 2;
  return 1;
}

export function getMaxStartIndex(totalSlides: number, visibleCount: number): number {
  return Math.max(0, totalSlides - visibleCount);
}
