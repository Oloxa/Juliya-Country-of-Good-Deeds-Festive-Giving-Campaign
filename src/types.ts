export type Lang = 'en' | 'uk';

export type HelperRole = 'individual' | 'company' | 'volunteer';

export interface AccessibilityState {
  fontScale: number;
  highContrast: boolean;
  readableFont: boolean;
  pauseMotion: boolean;
}

export interface ContactFormValues {
  name: string;
  email: string;
  role: HelperRole;
  topic: string;
  message: string;
  consent: boolean;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
  consent?: string;
}

export interface LinkedInPostItem {
  id: string;
  urn: string;
  iframeSrc: string;
  postUrl: string;
  titleEn: string;
  titleUk: string;
  excerptEn: string;
  excerptUk: string;
  tagEn: string;
  tagUk: string;
}
