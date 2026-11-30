import React from 'react';

interface SliderTick {
  value: number;
  label: string;
  shortLabel?: string;
}

const SLIDER_MIN = 45;
const SLIDER_MAX = 150;
const SLIDER_SPAN = SLIDER_MAX - SLIDER_MIN;
const THUMB_HALF_PX = 11; // matches 22px thumb in index.css

const TICKS: SliderTick[] = [
  { value: 45, label: '45' },
  { value: 60, label: '60' },
  { value: 90, label: '90 Base', shortLabel: '90' },
  { value: 108, label: '108' },
  { value: 150, label: '150 Peak', shortLabel: '150' },
];

interface VolumeStressTestSliderProps {
  value: number;
  onChange: (nextValue: number) => void;
}

/**
 * Precision-calibrated daily volume range slider where every landmark tick
 * aligns to the exact horizontal center of the 22px slider thumb, with a live
 * filled progress track and clickable preset jump points.
 */
export function VolumeStressTestSlider({ value, onChange }: VolumeStressTestSliderProps) {
  const clamped = Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, value));
  const fillPct = ((clamped - SLIDER_MIN) / SLIDER_SPAN) * 100;

  return (
    <div className="space-y-3 select-none">
      {/* Track + Precision Tick Marks */}
      <div className="relative pt-1 pb-7">
        <input
          type="range"
          min={SLIDER_MIN}
          max={SLIDER_MAX}
          step={1}
          value={clamped}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Simulate daily cup volume"
          aria-valuemin={SLIDER_MIN}
          aria-valuemax={SLIDER_MAX}
          aria-valuenow={clamped}
          className="citrus-slider block relative z-10"
          style={{
            background: `linear-gradient(to right, #F58220 0%, #F58220 ${fillPct}%, #E7E5E4 ${fillPct}%, #E7E5E4 100%)`,
          }}
        />

        {/* Exact Thumb-Center Aligned Tick Marks & Clickable Labels */}
        <div className="relative w-full mt-2 h-6">
          {TICKS.map((tick) => {
            const ratio = (tick.value - SLIDER_MIN) / SLIDER_SPAN;
            const isExact = clamped === tick.value;
            const isPassed = clamped >= tick.value;
            const isFirst = tick.value === SLIDER_MIN;
            const isLast = tick.value === SLIDER_MAX;

            return (
              <div
                key={tick.value}
                className="absolute top-0"
                style={{
                  left: `calc(${THUMB_HALF_PX}px + (100% - ${THUMB_HALF_PX * 2}px) * ${ratio})`,
                }}
              >
                {/* Vertical hair-tick dead-center under thumb position */}
                <span
                  aria-hidden="true"
                  className={`block w-[1.5px] h-2 -translate-x-1/2 mx-auto transition-colors ${
                    isExact
                      ? 'bg-[#F58220]'
                      : isPassed
                      ? 'bg-[#F58220]/55'
                      : 'bg-[#D6D3D1]'
                  }`}
                />

                {/* Clickable numeric preset label */}
                <button
                  type="button"
                  onClick={() => onChange(tick.value)}
                  className={`mt-1 block tabular-nums-mono text-[11px] leading-none whitespace-nowrap transition-colors cursor-pointer ${
                    isFirst
                      ? '-translate-x-[11px] text-left'
                      : isLast
                      ? 'translate-x-[calc(-100%+11px)] text-right'
                      : '-translate-x-1/2 text-center'
                  } ${
                    isExact
                      ? 'font-bold text-[#F58220]'
                      : 'font-medium text-[#78716C] hover:text-[#141413]'
                  }`}
                >
                  <span className="hidden sm:inline">{tick.label}</span>
                  <span className="sm:hidden">{tick.shortLabel ?? tick.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
