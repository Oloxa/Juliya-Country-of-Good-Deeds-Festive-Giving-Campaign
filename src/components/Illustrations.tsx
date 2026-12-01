import React, { useEffect, useState } from 'react';

interface HeroCapsuleProps {
  caption: string;
  pauseMotion: boolean;
}

const HERO_CAPSULE_IMAGES = {
  sunflowers: '/src/assets/images/hero_sunflowers_1796092513274.jpg',
  coordinator: '/src/assets/images/hero_coordinator_warmth_1796092513672.jpg',
  hands: '/src/assets/images/hero_caring_hands_1796092514016.jpg',
  community: '/src/assets/images/heart_kyiv_community_1796092516121.jpg',
};

export function HeroCapsuleComposition({ caption, pauseMotion }: HeroCapsuleProps) {
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 });
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (pauseMotion) {
      setCursorOffset({ x: 0, y: 0 });
      return;
    }
    const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (mq?.matches) return;

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      setCursorOffset({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [pauseMotion]);

  const markFailed = (key: string) =>
    setFailedImages((prev) => ({ ...prev, [key]: true }));

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none py-6" aria-label={caption}>
      {/* Drifting sunflower petals & golden candle lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible"
        style={{
          transform: pauseMotion
            ? undefined
            : `translate3d(${cursorOffset.x}px, ${cursorOffset.y}px, 0)`,
          transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <svg
          className="animate-petal absolute -top-1 left-4 h-10 w-10 text-[#F4B400]/85 drop-shadow-sm"
          viewBox="0 0 40 40"
          fill="currentColor"
        >
          <path d="M20 2C26 11 30 20 20 38C10 20 14 11 20 2Z" />
        </svg>
        <svg
          className="animate-petal absolute right-3 top-8 h-8 w-8 text-[#F4B400]/75"
          style={{ animationDelay: '1.8s' }}
          viewBox="0 0 40 40"
          fill="currentColor"
        >
          <path d="M20 4C28 12 28 24 20 36C12 24 12 12 20 4Z" />
        </svg>
        <svg
          className="animate-petal absolute bottom-8 left-2 h-9 w-9 text-[#6B8F71]/80"
          style={{ animationDelay: '3.2s' }}
          viewBox="0 0 40 40"
          fill="currentColor"
        >
          <path d="M8 32C12 16 20 8 34 6C30 22 22 30 8 32Z" />
        </svg>
        <span className="absolute right-10 bottom-8 h-4 w-4 rounded-full bg-[#F4B400]/60 blur-[1px]" />
        <span className="absolute left-14 top-14 h-3 w-3 rounded-full bg-[#C9503A]/45" />
      </div>

      {/* Slanted diagonal capsule photo collage (Gainlove & Charius inspired) */}
      <div className="relative mx-auto flex items-center justify-center px-2 py-4">
        <div className="relative grid w-full max-w-[490px] grid-cols-12 items-center gap-3 sm:gap-4">
          {/* Slanted Capsule 1: Golden sunflowers & Kyiv skyline */}
          <div className="col-span-4 translate-y-6 -rotate-12">
            <div className="capsule-morph hc-border relative aspect-[9/19] overflow-hidden bg-gradient-to-b from-[#0F2A4A] to-[#D69200] shadow-xl ring-4 ring-[#FFF8EC]">
              {!failedImages.sunflowers && (
                <img
                  src={HERO_CAPSULE_IMAGES.sunflowers}
                  alt="Golden sunflowers blooming against Kyiv domes in warm late afternoon sunlight"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => markFailed('sunflowers')}
                  className="h-full w-full rotate-12 scale-135 object-cover object-center"
                />
              )}
            </div>
          </div>

          {/* Slanted Capsule 2 (Center dominant): Coordinator holding festive gift */}
          <div className="col-span-4 -translate-y-4 -rotate-12 z-10">
            <div className="capsule-morph hc-border relative aspect-[9/20] overflow-hidden bg-gradient-to-b from-[#DCE9F7] to-[#F4D37D] shadow-2xl ring-4 ring-[#FFF8EC]">
              {!failedImages.coordinator && (
                <img
                  src={HERO_CAPSULE_IMAGES.coordinator}
                  alt="Warm portrait of a Ukrainian charity project coordinator smiling while holding a festive gift parcel"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => markFailed('coordinator')}
                  className="h-full w-full rotate-12 scale-135 object-cover object-top"
                />
              )}
            </div>
          </div>

          {/* Slanted Capsule 3: Caring hands preparing festive parcel */}
          <div className="col-span-4 translate-y-2 -rotate-12">
            <div className="capsule-morph hc-border relative aspect-[9/19] overflow-hidden bg-gradient-to-br from-[#C9503A] to-[#8F2E1D] shadow-xl ring-4 ring-[#FFF8EC]">
              {!failedImages.hands && (
                <img
                  src={HERO_CAPSULE_IMAGES.hands}
                  alt="Caring human hands tying twine around a festive holiday parcel beside a glowing candle and dried sunflowers"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => markFailed('hands')}
                  className="h-full w-full rotate-12 scale-135 object-cover object-center"
                />
              )}
            </div>
          </div>
        </div>

        {/* Overlapping circular photo badge inspired by Charius/Gainlove */}
        <div className="absolute -bottom-2 left-6 sm:left-10 z-20 h-20 w-20 overflow-hidden rounded-full border-4 border-[#FFF8EC] bg-[#0F2A4A] shadow-lg">
          {!failedImages.sunflowersBadge && (
            <img
              src={HERO_CAPSULE_IMAGES.sunflowers}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              loading="eager"
              onError={() => markFailed('sunflowersBadge')}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>

      {/* Clean unclipped caption below the slanted capsule cluster */}
      <p className="mt-4 text-center text-sm font-semibold text-[#0F2A4A]/85">
        {caption}
      </p>
    </div>
  );
}

export function HeartCommunityVisual({ label }: { label: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [badgeFailed, setBadgeFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Normalized objectBoundingBox clipPath for true HTML <img> inside a heart shape */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="heartPhotoClip" clipPathUnits="objectBoundingBox">
            <path d="M0.5 0.94 C0.47 0.92 0.05 0.62 0.05 0.31 C0.05 0.14 0.18 0.04 0.32 0.04 C0.41 0.04 0.47 0.09 0.5 0.16 C0.53 0.09 0.59 0.04 0.68 0.04 C0.82 0.04 0.95 0.14 0.95 0.31 C0.95 0.62 0.53 0.92 0.5 0.94 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Heart-masked real community photo */}
      <div
        className="relative aspect-square w-full bg-gradient-to-br from-[#0F2A4A] via-[#1D4472] to-[#D69200] drop-shadow-xl"
        style={{ clipPath: 'url(#heartPhotoClip)' }}
      >
        {!imgFailed && (
          <img
            src={HERO_CAPSULE_IMAGES.community}
            alt={label}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      {/* Overlapping circular photo accent */}
      <div className="absolute bottom-4 right-2 z-10 h-24 w-24 overflow-hidden rounded-full border-4 border-[#FFF8EC] bg-[#0F2A4A] shadow-lg">
        {!badgeFailed && (
          <img
            src={HERO_CAPSULE_IMAGES.hands}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setBadgeFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}

interface CandleProps {
  lit: boolean;
  onToggle: () => void;
  heading: string;
  prompt: string;
  buttonOff: string;
  buttonOn: string;
  thankYou: string;
}

export function CandleOfKindness({
  lit,
  onToggle,
  heading,
  prompt,
  buttonOff,
  buttonOn,
  thankYou,
}: CandleProps) {
  return (
    <div className="hc-border rounded-[2rem] bg-[#0F2A4A] p-6 sm:p-8 text-[#FFF8EC] shadow-lg">
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative flex h-32 w-28 shrink-0 items-center justify-center">
          {lit && (
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[#F4B400]/30 blur-xl transition-opacity duration-500"
            />
          )}
          <svg
            viewBox="0 0 110 130"
            className="relative h-28 w-24"
            aria-hidden="true"
          >
            {lit && (
              <>
                <circle cx="55" cy="36" r="32" fill="#F4B400" opacity="0.22" />
                <circle cx="55" cy="36" r="18" fill="#F4B400" opacity="0.38" />
              </>
            )}
            <ellipse cx="55" cy="116" rx="34" ry="8" fill="#DCE9F7" opacity="0.3" />
            <rect x="33" y="54" width="44" height="60" rx="8" fill="#FFF8EC" />
            <path d="M33 62 Q45 72 55 62 Q65 72 77 62" fill="#F5EEDF" />
            <line x1="55" y1="54" x2="55" y2="44" stroke="#1B1B1F" strokeWidth="2.5" strokeLinecap="round" />
            {lit ? (
              <g className="animate-candle-flame">
                <path
                  d="M55 16 C64 29 65 42 55 46 C45 42 46 29 55 16 Z"
                  fill="#F4B400"
                />
                <path
                  d="M55 26 C59 33 59 41 55 44 C51 41 51 33 55 26 Z"
                  fill="#FFF8EC"
                />
              </g>
            ) : (
              <circle cx="55" cy="42" r="2.5" fill="#DCE9F7" opacity="0.55" />
            )}
          </svg>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h3 className="font-display text-2xl font-semibold text-[#FFF8EC]">
            {heading}
          </h3>
          <p className="mt-2 text-base text-[#DCE9F7] leading-relaxed">
            {prompt}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <button
              type="button"
              onClick={onToggle}
              aria-pressed={lit}
              className={`min-h-[44px] rounded-full px-6 py-2.5 text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lit
                  ? 'bg-[#FFF8EC] text-[#0F2A4A] hover:bg-[#DCE9F7]'
                  : 'bg-[#F4B400] text-[#0F2A4A] hover:bg-[#ffc629]'
              }`}
            >
              {lit ? buttonOn : buttonOff}
            </button>
          </div>
          <div aria-live="polite" className="mt-3 min-h-[1.5rem]">
            {lit && (
              <p className="text-sm font-medium text-[#F4B400]">
                {thankYou}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScribbleUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 22"
      fill="none"
      className={`pointer-events-none block h-4 w-full ${className}`}
      preserveAspectRatio="none"
    >
      <path
        className="scribble-path"
        d="M4 15 C64 4, 138 20, 202 8 C236 3, 260 12, 276 7"
        stroke="#F4B400"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaveDivider({
  fill = '#DCE9F7',
  flip = false,
}: {
  fill?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`}
    >
      <svg
        viewBox="0 0 1440 72"
        className="block h-10 w-full sm:h-14"
        preserveAspectRatio="none"
      >
        <path
          d="M0,36 C240,72 480,0 720,36 C960,72 1200,10 1440,38 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function BeneficiaryIcon({ id, className = 'h-8 w-8' }: { id: string; className?: string }) {
  switch (id) {
    case 'ill-children':
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <path d="M18 30 C18 30 6 22 6 13 C6 9 9.2 6 13 6 C15.5 6 17.2 7.4 18 9 C18.8 7.4 20.5 6 23 6 C26.8 6 30 9 30 13 C30 22 18 30 18 30 Z" strokeLinejoin="round" />
          <path d="M18 13 V21 M14 17 H22" strokeLinecap="round" />
        </svg>
      );
    case 'orphanages':
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <circle cx="13" cy="12" r="3.5" />
          <circle cx="23" cy="13" r="3" />
          <path d="M7 28 C7 22 19 22 19 28" strokeLinecap="round" />
          <path d="M19 28 C19 23 29 23 29 28" strokeLinecap="round" />
          <path d="M18 5 L20 8 L23 8.5 L20.8 10.5 L21.4 13.5 L18 12 L14.6 13.5 L15.2 10.5 L13 8.5 L16 8 Z" strokeLinejoin="round" />
        </svg>
      );
    case 'large-families':
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <path d="M5 17 L18 6 L31 17" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 14 V30 H27 V14" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="20" r="2" />
          <circle cx="21" cy="20" r="2" />
          <path d="M12 29 V25 M24 29 V25" strokeLinecap="round" />
        </svg>
      );
    case 'pensioners':
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <path d="M10 18 H23 V24 C23 27.3 20.3 30 17 30 H16 C12.7 30 10 27.3 10 24 V18 Z" strokeLinejoin="round" />
          <path d="M23 19 H26 C27.6 19 29 20.4 29 22 C29 23.6 27.6 25 26 25 H23" />
          <path d="M13 12 C13 10 15 9 14 7 M19 12 C19 10 21 9 20 7" strokeLinecap="round" />
        </svg>
      );
    case 'disabilities':
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="12" />
          <path d="M11 19 C14 23 22 23 25 19" strokeLinecap="round" />
          <path d="M13 13 L18 10 L23 13" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'social-cultural':
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <path d="M6 27 V11 C11 9 15 10 18 12 C21 10 25 9 30 11 V27 C25 25 21 26 18 28 C15 26 11 25 6 27 Z" strokeLinejoin="round" />
          <path d="M18 12 V28" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <circle cx="11" cy="14" r="2.5" />
          <circle cx="18" cy="10" r="2.5" />
          <circle cx="25" cy="14" r="2.5" />
          <path d="M12 24 C12 20 15 17 18 17 C21 17 24 20 24 24 C24 26.5 22 28 19.5 28 C18.5 28 18 27.5 18 27.5 C18 27.5 17.5 28 16.5 28 C14 28 12 26.5 12 24 Z" strokeLinejoin="round" />
        </svg>
      );
  }
}
