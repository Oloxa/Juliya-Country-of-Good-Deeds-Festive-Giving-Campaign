import React, { useState } from 'react';
import { Accessibility, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import type { CopyBundle } from '../i18n/content';
import type { AccessibilityState } from '../types';
import { MAX_FONT_SCALE, MIN_FONT_SCALE } from '../utils/campaignLogic';

interface AccessibilityToolbarProps {
  copy: CopyBundle['a11y'];
  state: AccessibilityState;
  onDecreaseFont: () => void;
  onIncreaseFont: () => void;
  onToggleHighContrast: () => void;
  onToggleReadableFont: () => void;
  onTogglePauseMotion: () => void;
  onReset: () => void;
}

export function AccessibilityToolbar({
  copy,
  state,
  onDecreaseFont,
  onIncreaseFont,
  onToggleHighContrast,
  onToggleReadableFont,
  onTogglePauseMotion,
  onReset,
}: AccessibilityToolbarProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-b border-[#0F2A4A]/10 bg-[#0F2A4A] text-[#FFF8EC]">
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="a11y-controls-panel"
          className="inline-flex min-h-[36px] items-center gap-2 rounded-md px-2 py-1 text-xs font-semibold text-[#FFF8EC] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Accessibility className="h-4 w-4 text-[#F4B400]" aria-hidden="true" />
          <span>{copy.toolbarToggle}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {/* Quick controls visible directly on desktop or when expanded on mobile */}
        <div
          id="a11y-controls-panel"
          role="region"
          aria-label={copy.toolbarLabel}
          className={`${
            expanded ? 'flex' : 'hidden sm:flex'
          } flex-wrap items-center gap-1.5 sm:gap-2`}
        >
          <div className="flex items-center rounded-md border border-white/20 bg-white/5">
            <button
              type="button"
              onClick={onDecreaseFont}
              disabled={state.fontScale <= MIN_FONT_SCALE}
              aria-label={copy.decreaseFont}
              className="min-h-[34px] min-w-[38px] px-2 text-xs font-bold text-[#FFF8EC] hover:bg-white/15 disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              {copy.decreaseFont}
            </button>
            <span className="px-1.5 text-[11px] font-medium tabular-nums text-[#DCE9F7]" aria-hidden="true">
              {Math.round(state.fontScale * 100)}%
            </span>
            <button
              type="button"
              onClick={onIncreaseFont}
              disabled={state.fontScale >= MAX_FONT_SCALE}
              aria-label={copy.increaseFont}
              className="min-h-[34px] min-w-[38px] px-2 text-xs font-bold text-[#FFF8EC] hover:bg-white/15 disabled:opacity-40 cursor-pointer whitespace-nowrap"
            >
              {copy.increaseFont}
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleHighContrast}
            aria-pressed={state.highContrast}
            className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              state.highContrast
                ? 'bg-[#F4B400] text-[#0F2A4A]'
                : 'border border-white/20 bg-white/5 text-[#FFF8EC] hover:bg-white/15'
            }`}
          >
            {copy.highContrast}
          </button>

          <button
            type="button"
            onClick={onToggleReadableFont}
            aria-pressed={state.readableFont}
            className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              state.readableFont
                ? 'bg-[#F4B400] text-[#0F2A4A]'
                : 'border border-white/20 bg-white/5 text-[#FFF8EC] hover:bg-white/15'
            }`}
          >
            {copy.readableFont}
          </button>

          <button
            type="button"
            onClick={onTogglePauseMotion}
            aria-pressed={state.pauseMotion}
            className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              state.pauseMotion
                ? 'bg-[#F4B400] text-[#0F2A4A]'
                : 'border border-white/20 bg-white/5 text-[#FFF8EC] hover:bg-white/15'
            }`}
          >
            {copy.pauseAnimations}
          </button>

          {(state.fontScale !== 1 ||
            state.highContrast ||
            state.readableFont ||
            state.pauseMotion) && (
            <button
              type="button"
              onClick={onReset}
              aria-label={copy.reset}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-md px-2 text-xs font-semibold text-[#DCE9F7] hover:bg-white/15 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.reset}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
