import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CupSoda,
  Droplets,
  Leaf,
  Plane,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MENU_VARIANTS, TerminalKey } from '../data/citraahaData';

interface InteractiveMenuGridProps {
  terminal?: TerminalKey;
}

const CUP_TRAVEL_FEATURES = [
  {
    icon: Droplets,
    title: 'Spill-Proof',
    detail: 'Snap-lock lid with red heart stopper prevents leaks at the gate.',
  },
  {
    icon: Smile,
    title: 'Kids-Safe',
    detail: 'Thickened, BPA-free, shatter-free frosted PP with smooth rim.',
  },
  {
    icon: Plane,
    title: 'Perfect for Travel',
    detail: 'Easy-grip U-base built for boarding walks and tray tables.',
  },
];

/**
 * Interactive Flagship Carousel Product Display:
 * - Top Variant Menu Bar for switching variants
 * - Large, eye-catching center hero stage with sunlit Valencia aura, architectural halo ring,
 *   and pixel-balanced transparent PNG cups smoothly gliding in a continuous 3-slot spring carousel
 * - Below the cup: Balanced Product Identity, Formulation summary, and 3 equal-height icon-led blocks:
 *   (1) Nutrition & Fiber Notes, (2) Inside the Cup, (3) Spill-Proof & Travel-Ready Cup
 */
export function InteractiveMenuGrid(_props: InteractiveMenuGridProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [prevActiveIndex, setPrevActiveIndex] = useState<number>(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const total = MENU_VARIANTS.length;
  const activeVariant = MENU_VARIANTS[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const prevVariant = MENU_VARIANTS[prevIndex];
  const nextVariant = MENU_VARIANTS[nextIndex];

  const selectVariant = (targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    setPrevActiveIndex(activeIndex);
    setActiveIndex(targetIndex);
  };

  const handleStep = (delta: number) => {
    setPrevActiveIndex(activeIndex);
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      className="rounded-3xl bg-gradient-to-b from-white via-[#FFFDFB] to-white border border-[#E7E5E4] px-4 py-8 sm:px-10 sm:py-12 shadow-[0_14px_44px_-22px_rgba(20,20,19,0.10)]"
    >
      {/* 1. TOP VARIANT MENU BAR */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Choose a Citraaha cold-pressed variant"
          className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-1 p-1.5 rounded-xl bg-[#FAF8F5] border border-[#E7E5E4]"
        >
          {MENU_VARIANTS.map((variant, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={variant.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectVariant(idx)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCarouselVariantTab"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#F58220] shadow-[0_6px_18px_-4px_rgba(245,130,32,0.55)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span
                    className={`tabular-nums-mono text-[11px] ${
                      isActive ? 'text-white/90' : 'text-[#F58220]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{variant.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. FLAGSHIP HERO CAROUSEL STAGE — LARGE, BALANCED, PREMIUM SPOTLIGHT */}
      <div className="relative mt-4 sm:mt-6 h-[340px] sm:h-[445px] md:h-[505px] w-full max-w-[1040px] mx-auto overflow-hidden select-none">
        {/* Sunlit Valencia Golden Studio Backlight Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[52%] w-[310px] h-[310px] sm:w-[410px] sm:h-[410px] md:w-[465px] md:h-[465px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(245,130,32,0.22) 0%, rgba(255,196,118,0.12) 42%, rgba(21,128,61,0.04) 64%, transparent 76%)',
            filter: 'blur(22px)',
          }}
        />

        {/* Delicate Architectural Champagne-Brass Halo Ring Echoing the Kiosk Canopy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[51%] w-[285px] h-[285px] sm:w-[375px] sm:h-[375px] md:w-[425px] md:h-[425px] rounded-full border border-[#B08D57]/25"
        />

        {/* Soft Studio Plinth Contact Shadow Grounding the Hero Cup */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-[22px] sm:bottom-[28px] md:bottom-[32px] -translate-x-1/2 w-[210px] sm:w-[270px] md:w-[310px] h-7 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(120, 62, 16, 0.24) 0%, rgba(120, 62, 16, 0.08) 54%, transparent 78%)',
          }}
        />

        {/* Left Carousel Arrow */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label={`Previous variant: ${prevVariant.name}`}
          className="absolute left-0 sm:left-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 border border-[#E7E5E4] hover:border-[#F58220] text-[#141413] hover:text-[#F58220] flex items-center justify-center shadow-[0_6px_18px_-6px_rgba(20,20,19,0.14)] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Continuously Mounted 3-Slot Balanced Spatial Cups */}
        <div className="relative w-full h-full flex items-center justify-center">
          {MENU_VARIANTS.map((variant, idx) => {
            // Circular slot offset: -1 (Left), 0 (Center), +1 (Right)
            let offset = idx - activeIndex;
            if (offset > 1) offset -= total;
            if (offset < -1) offset += total;

            const isCenter = offset === 0;
            const wasPreviouslyCenter = idx === prevActiveIndex && !isCenter;

            // Layering guarantees the departing center cup glides smoothly above the wrap-around cup
            const zIndex = isCenter ? 30 : wasPreviouslyCenter ? 20 : 10;

            return (
              <motion.button
                key={variant.id}
                type="button"
                onClick={() => selectVariant(idx)}
                aria-label={isCenter ? variant.name : `Select ${variant.name}`}
                aria-pressed={isCenter}
                initial={false}
                animate={{
                  x: `${offset * 56}%`,
                  y: isCenter ? -6 : 26,
                  scale: isCenter ? 1 : 0.65,
                  opacity: isCenter ? 1 : 0.5,
                }}
                whileHover={
                  isCenter
                    ? undefined
                    : {
                        scale: 0.71,
                        opacity: 0.86,
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.16 }
                    : {
                        type: 'spring',
                        stiffness: 205,
                        damping: 26,
                        mass: 0.9,
                      }
                }
                style={{ zIndex }}
                className={`absolute w-[315px] sm:w-[435px] md:w-[500px] flex flex-col items-center focus-visible:outline-none group ${
                  isCenter ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="relative w-full aspect-[6/5] flex items-center justify-center">
                  {!imgErrors[variant.id] ? (
                    <img
                      src={variant.image}
                      alt={isCenter ? variant.imageAlt : ''}
                      aria-hidden={!isCenter}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [variant.id]: true }))
                      }
                      className={`w-full h-full object-contain pointer-events-none select-none transition-[filter] duration-300 ${
                        isCenter
                          ? 'drop-shadow-[0_22px_28px_rgba(160,72,12,0.18)]'
                          : 'drop-shadow-[0_10px_14px_rgba(20,20,19,0.08)]'
                      }`}
                    />
                  ) : (
                    <div className="p-6 text-center">
                      <p className="tabular-nums-mono text-xs font-semibold text-[#F58220]">
                        {variant.volume}
                      </p>
                      <p className="font-display text-xl font-bold text-[#141413] mt-1">
                        {variant.name}
                      </p>
                    </div>
                  )}
                </div>

                {/* Subtle caption under flanking side cups */}
                <span
                  className={`mt-1 text-xs font-medium tracking-tight transition-opacity duration-200 ${
                    isCenter
                      ? 'opacity-0 pointer-events-none'
                      : 'opacity-85 group-hover:opacity-100 text-[#57534E] group-hover:text-[#141413]'
                  }`}
                >
                  {variant.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Right Carousel Arrow */}
        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label={`Next variant: ${nextVariant.name}`}
          className="absolute right-0 sm:right-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 border border-[#E7E5E4] hover:border-[#F58220] text-[#141413] hover:text-[#F58220] flex items-center justify-center shadow-[0_6px_18px_-6px_rgba(20,20,19,0.14)] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* 3. BELOW THE CUP — BALANCED FORMULATION IDENTITY & 3 EQUAL ICON-LED BLOCKS */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeVariant.id}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 pt-7 border-t border-[#E7E5E4] max-w-5xl mx-auto space-y-7"
        >
          {/* Product Name, Formulation Metadata & Description */}
          <div className="text-center space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm text-[#57534E]">
              <span className="font-semibold text-[#F58220]">{activeVariant.rankTag}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums-mono font-medium text-[#141413]">
                {activeVariant.volume}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#15803D]">{activeVariant.highlights[0]}</span>
              <span aria-hidden="true">·</span>
              <span>{activeVariant.highlights[1]}</span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
              {activeVariant.name}
            </h3>

            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-2xl mx-auto">
              {activeVariant.summary}
            </p>
          </div>

          {/* 3 Equal-Height Icon-Led Blocks: Nutrition & Fiber | Inside the Cup | Spill-Proof & Travel-Ready */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch text-left">
            {/* Block 1: Nutrition & Fiber Notes */}
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-5 sm:p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#ECFDF3] border border-[#BBF7D0] text-[#15803D] flex items-center justify-center shrink-0">
                  <Leaf className="w-4 h-4" />
                </span>
                <p className="text-xs font-semibold text-[#15803D]">
                  Nutrition &amp; Fiber Notes
                </p>
              </div>
              <p className="text-sm text-[#141413] leading-relaxed">
                {activeVariant.fiberNote}
              </p>
            </div>

            {/* Block 2: Inside the Cup */}
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-5 sm:p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#FFF4EA] border border-[#FED7AA] text-[#F58220] flex items-center justify-center shrink-0">
                  <CupSoda className="w-4 h-4" />
                </span>
                <p className="text-xs font-semibold text-[#141413]">Inside the Cup</p>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#57534E]">
                {activeVariant.ingredients.map((ing) => (
                  <li key={ing} className="leading-snug">
                    · {ing}
                  </li>
                ))}
              </ul>
            </div>

            {/* Block 3: Spill-Proof, Kids-Safe & Travel-Ready Cup */}
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-5 sm:p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#FFF4EA] border border-[#FED7AA] text-[#F58220] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <p className="text-xs font-semibold text-[#141413]">
                  Spill-Proof &amp; Travel-Ready
                </p>
              </div>
              <ul className="space-y-2.5">
                {CUP_TRAVEL_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <li key={feat.title} className="flex items-start gap-2.5">
                      <Icon className="w-3.5 h-3.5 text-[#F58220] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#57534E] leading-snug">
                        <span className="font-semibold text-[#141413]">{feat.title}:</span>{' '}
                        {feat.detail}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Carousel Position Indicators */}
      <div className="mt-7 flex items-center justify-center gap-2" aria-label="Carousel slide indicators">
        {MENU_VARIANTS.map((variant, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => selectVariant(idx)}
              aria-label={`View ${variant.name}`}
              aria-current={isActive ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                isActive ? 'w-9 bg-[#F58220]' : 'w-2.5 bg-[#D6D3D1] hover:bg-[#A8A29E]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

interface MenuSectionProps {
  terminal: TerminalKey;
  onTerminalChange: (key: TerminalKey) => void;
}

export function MenuSection(_props: MenuSectionProps) {
  return (
    <section
      id="menu"
      className="py-16 sm:py-24 bg-milky-mesh-alt border-t border-[#E7E5E4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#57534E]">
              <span className="tabular-nums-mono text-[#F58220] font-semibold">01.</span>
              <span>Signature Menu Lineup</span>
              <span aria-hidden="true">·</span>
              <span>Crafted by People Who Care</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
              Three Focused Variants. Zero Added Sugar.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#57534E] max-w-md lg:text-right leading-relaxed">
            Select a variant above the cup to explore each cold-pressed pour and its fiber balance.
          </p>
        </div>

        <InteractiveMenuGrid />
      </div>
    </section>
  );
}
