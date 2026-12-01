import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface StickyGiveBarProps {
  label: string;
  onClick: () => void;
}

export function StickyGiveBar({ label, onClick }: StickyGiveBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      const pastHero = window.scrollY > 560;
      const contactEl = document.getElementById('contact');
      const contactRect = contactEl?.getBoundingClientRect();
      const contactVisible = contactRect
        ? contactRect.top < window.innerHeight * 0.85
        : false;
      setVisible(pastHero && !contactVisible);
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, []);

  if (!visible) return null;

  // Docked cleanly at bottom edge on mobile (<768px) so it never floats over cards or mid-screen prose.
  // On tablet/desktop (>=768px), the sticky header already carries the persistent Give CTA without overlapping content.
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#0F2A4A]/15 bg-[#0F2A4A]/95 px-4 py-2 backdrop-blur-md">
      <button
        type="button"
        onClick={onClick}
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#F4B400] px-5 py-2 text-sm font-bold text-[#0F2A4A] shadow-sm hover:bg-[#ffc629] transition-colors cursor-pointer whitespace-nowrap"
      >
        <Heart className="h-4 w-4 fill-current text-[#C9503A]" aria-hidden="true" />
        <span>{label}</span>
      </button>
    </div>
  );
}
