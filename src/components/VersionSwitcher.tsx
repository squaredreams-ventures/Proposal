import React from 'react';

export type ViewMode = 'presentation' | 'classic';

interface VersionSwitcherProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
  compact?: boolean;
}

/**
 * Clean single-line segmented version switcher allowing seamless switching
 * between the new visual-left Presentation edition and the Classic web showcase.
 */
export function VersionSwitcher({ mode, onChange, compact = false }: VersionSwitcherProps) {
  return (
    <div
      className={`no-print inline-flex items-center p-1 rounded-xl bg-white/95 border border-[#E7E5E4] shadow-[0_2px_12px_rgba(20,20,19,0.06)] ${
        compact ? 'text-[11px]' : 'text-xs'
      }`}
      role="tablist"
      aria-label="Switch pitch layout version"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'presentation'}
        onClick={() => onChange('presentation')}
        className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] ${
          mode === 'presentation'
            ? 'bg-[#F58220] text-white'
            : 'text-[#57534E] hover:text-[#141413]'
        }`}
      >
        Presentation
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'classic'}
        onClick={() => onChange('classic')}
        className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] ${
          mode === 'classic'
            ? 'bg-[#F58220] text-white'
            : 'text-[#57534E] hover:text-[#141413]'
        }`}
      >
        Classic Deck
      </button>
    </div>
  );
}
