import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  FINANCIAL_CONSTANTS,
  TERMINAL_CONFIGS,
  TerminalKey,
  formatINR,
} from '../data/citraahaData';
import { OrangeOdysseyMorphStage } from './OrangeOdysseyMorphStage';
import { PauseMotif } from './CitraahaLogo';

interface OdysseyChapter {
  id: string;
  index: string;
  stageLabel: string;
  locationTag: string;
  headline: string;
  accentWord: string;
  narrative: string;
  humanLabel: string;
  humanStory: string;
}

const ODYSSEY_CHAPTERS: OdysseyChapter[] = [
  {
    id: 'chapter-orchard',
    index: '01',
    stageLabel: 'Orchard Branch',
    locationTag: 'Egypt & South Africa',
    headline: 'Pure Valencia Oranges.',
    accentWord: 'Pressed Live. Zero Secrets.',
    narrative:
      'Sun-ripened across counter-seasonal harvests in Egypt (Nov–Apr) and South Africa (May–Oct) for thin rinds and natural Brix sweetness—zero concentrates, year-round.',
    humanLabel: 'Dawn Orchard Growers',
    humanStory:
      'Third-generation growers hand-pick each Valencia orange at cool first light so every fruit leaves the branch unbruised.',
  },
  {
    id: 'chapter-transit',
    index: '02',
    stageLabel: '4°C Transit',
    locationTag: 'Africa → Hyderabad',
    headline: 'Two continents,',
    accentWord: 'one unbroken cold chain.',
    narrative:
      'Once harvested, fruit transitions directly into sealed 4°C refrigerated air and maritime corridors straight to Hyderabad’s airside terminal prep bay.',
    humanLabel: 'Cold-Chain Stewards',
    humanStory:
      'Quality specialists verify temperature logs, citrus aroma, and peel integrity at every transit handoff.',
  },
  {
    id: 'chapter-extraction',
    index: '03',
    stageLabel: 'Deconstruct & Press',
    locationTag: 'Walk-In Glass Kiosk',
    headline: 'Washed in plain sight.',
    accentWord: 'Deconstructed cleanly.',
    narrative:
      'Inside our open-entry 6-foot curved glass kiosk, every orange is visibly washed, halved, and gently cold-pressed—keeping bitter peel oils completely out of your cup.',
    humanLabel: 'Warm Human Hospitality',
    humanStory:
      'Real people who genuinely care for your health greet you eye-to-eye—never cold, robotic machines dispensing drinks without emotion.',
  },
  {
    id: 'chapter-pour',
    index: '04',
    stageLabel: 'Pure 30s Pour',
    locationTag: 'Fiber-Balanced Cup',
    headline: 'Cold Pressed in 30 seconds.',
    accentWord: 'Balanced before you board.',
    narrative:
      'Pure golden juice streams straight into the cup—thoughtfully paired with 10 whole almonds, hydrated chia & basil seeds, or fresh ginger and mineral salt.',
    humanLabel: ';: Pause. Refresh. Fly.',
    humanStory:
      'Airports rush travelers forward. Citraaha delivers 30 seconds of clean, unhurried nourishment at the gate.',
  },
];

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

interface OrangeOdysseySectionProps {
  terminal: TerminalKey;
}

export function OrangeOdysseySection({ terminal }: OrangeOdysseySectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [hudCollapsed, setHudCollapsed] = useState<boolean>(false);

  // Framer Motion scroll API for precise morph scrubbing across the 4-chapter odyssey
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.0005,
  });

  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const nearest = Math.min(
        ODYSSEY_CHAPTERS.length - 1,
        Math.max(0, Math.round(latest * (ODYSSEY_CHAPTERS.length - 1)))
      );
      setActiveChapter((prev) => (prev === nearest ? prev : nearest));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToChapter = (index: number) => {
    const target = chapterRefs.current[index];
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Synced Hero Financial KPIs from active Domestic / International terminal
  const term = TERMINAL_CONFIGS[terminal];
  const avgCM = term.avgPrice - FINANCIAL_CONSTANTS.weightedVarCost;
  const breakEven = FINANCIAL_CONSTANTS.dailyFixed / avgCM;
  const profit90 = 90 * avgCM * 30 - FINANCIAL_CONSTANTS.monthlyFixed;
  const payback90 = FINANCIAL_CONSTANTS.capex / profit90;

  return (
    <div id="top" ref={wrapperRef} className="relative bg-milky-mesh-hero">
      {/* Sticky full-viewport Framer Motion morphing stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Right-aligned desktop studio canvas / upper-centered mobile stage */}
        <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-8 flex items-start pt-16 lg:pt-0 lg:items-center justify-center lg:justify-end">
          <div className="w-[min(420px,88vw)] h-[42vh] lg:w-[54%] lg:max-w-[660px] lg:h-[82vh] lg:max-h-[660px] flex items-center justify-center">
            <OrangeOdysseyMorphStage progress={smoothProgress} />
          </div>
        </div>

        {/* Soft mobile-only readability fade below upper visual; desktop stays crisp side-by-side */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62vh] bg-gradient-to-t from-[#FDFCFB] via-[#FDFCFB]/95 to-transparent lg:hidden"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFFFFF] to-transparent"
          aria-hidden="true"
        />

        {/* Scroll-linked hairline story progress bar directly below sticky header */}
        <div className="pointer-events-none absolute top-16 left-0 right-0 h-[2px] bg-[#E7E5E4]/70 z-20">
          <motion.div
            style={{ scaleX: progressBarScaleX, transformOrigin: '0% 50%' }}
            className="h-full bg-[#F58220]"
          />
        </div>

        {/* Collapsible bottom 4-chapter morph scrubber dock */}
        <div className="no-print absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[min(680px,92vw)] flex flex-col items-center pointer-events-auto">
          <button
            type="button"
            onClick={() => setHudCollapsed((prev) => !prev)}
            className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium text-[#57534E] hover:text-[#141413] bg-white border border-[#E7E5E4] rounded-md transition-colors cursor-pointer"
          >
            {hudCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Show Odyssey Stages</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Hide Stages</span>
              </>
            )}
          </button>

          {!hudCollapsed && (
            <div className="w-full rounded-xl bg-white border border-[#E7E5E4] p-1.5 shadow-sm">
              <div
                className="grid grid-cols-4 gap-1"
                role="tablist"
                aria-label="Orange Odyssey morph stages"
              >
                {ODYSSEY_CHAPTERS.map((chapter, idx) => {
                  const isActive = activeChapter === idx;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => scrollToChapter(idx)}
                      className={`px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] ${
                        isActive
                          ? 'bg-[#F58220] text-white'
                          : 'text-[#57534E] hover:text-[#141413] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      <span
                        className={`block tabular-nums-mono text-[10px] ${
                          isActive ? 'text-white/90' : 'text-[#F58220]'
                        }`}
                      >
                        {chapter.index}
                      </span>
                      <span className="block text-[11px] sm:text-xs font-semibold truncate">
                        {chapter.stageLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
              {/* Continuous scroll-scrubbed progress indicator inside dock */}
              <div className="mt-1.5 h-[2px] w-full bg-[#F1ECE6] rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleX: progressBarScaleX, transformOrigin: '0% 50%' }}
                  className="h-full bg-[#F58220]"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scroll-Triggered Narrative Chapters paired side-by-side on desktop */}
      <div className="relative z-20 -mt-[100vh] pointer-events-none">
        {ODYSSEY_CHAPTERS.map((chapter, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === ODYSSEY_CHAPTERS.length - 1;
          return (
            <section
              key={chapter.id}
              id={chapter.id}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              className="min-h-[92vh] sm:min-h-[96vh] flex items-end pb-24 lg:items-center lg:py-24"
            >
              <div className="max-w-[1280px] mx-auto px-5 sm:px-8 w-full">
                <motion.div
                  variants={textContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.35 }}
                  className="max-w-[520px] pointer-events-auto space-y-5"
                >
                  {/* Chapter kicker (unboxed clean metadata) */}
                  <motion.div
                    variants={textItemVariants}
                    className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#57534E]"
                  >
                    <span className="tabular-nums-mono font-semibold text-[#F58220]">
                      {chapter.index} / 04
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#141413] font-semibold">{chapter.stageLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.locationTag}</span>
                  </motion.div>

                  {/* Headline */}
                  <motion.div variants={textItemVariants}>
                    {isFirst ? (
                      <h1
                        className="font-display font-bold tracking-[-0.03em] text-[#141413] leading-[1.06] text-balance"
                        style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
                      >
                        {chapter.headline}{' '}
                        <span className="text-[#F58220]">{chapter.accentWord}</span>
                      </h1>
                    ) : (
                      <h2
                        className="font-display font-bold tracking-[-0.03em] text-[#141413] leading-[1.08] text-balance"
                        style={{ fontSize: 'clamp(1.95rem, 3.5vw, 3rem)' }}
                      >
                        {chapter.headline}{' '}
                        <span className="text-[#F58220]">{chapter.accentWord}</span>
                      </h2>
                    )}
                  </motion.div>

                  {/* Concise narrative */}
                  <motion.p
                    variants={textItemVariants}
                    className="text-[15px] sm:text-base text-[#57534E] leading-relaxed"
                  >
                    {chapter.narrative}
                  </motion.p>

                  {/* Compact Human Craft Spotlight */}
                  <motion.div
                    variants={textItemVariants}
                    className="rounded-xl bg-white border border-[#E7E5E4] p-4 sm:p-5 space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-[#15803D]">
                      Human Craft · {chapter.humanLabel}
                    </p>
                    <p className="text-sm text-[#141413] leading-relaxed">
                      {chapter.humanStory}
                    </p>
                  </motion.div>

                  {/* Hero Dual CTAs + Synced 4-KPI Strip on Chapter 01 */}
                  {isFirst && (
                    <>
                      <motion.div
                        variants={textItemVariants}
                        className="flex flex-wrap items-center gap-3 pt-1"
                      >
                        <button
                          type="button"
                          onClick={() => scrollToSection('financials')}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#F58220] hover:bg-[#D96B0C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220]"
                        >
                          <span>Financial Pitch &amp; Simulator</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => scrollToSection('menu')}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#141413] bg-white border border-[#E7E5E4] hover:border-[#141413] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Explore Menu</span>
                          <ArrowDownRight className="w-4 h-4 text-[#57534E]" />
                        </button>
                      </motion.div>

                      <motion.div
                        variants={textItemVariants}
                        className="pt-4 border-t border-[#E7E5E4] grid grid-cols-2 sm:grid-cols-4 gap-4"
                      >
                        <div>
                          <p className="text-[11px] font-medium text-[#78716C]">Entry ({term.label})</p>
                          <p className="tabular-nums-mono text-lg sm:text-xl font-bold text-[#F58220]">
                            {formatINR(term.prices[0])}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-[#78716C]">Break-Even</p>
                          <p className="tabular-nums-mono text-lg sm:text-xl font-bold text-[#141413]">
                            {breakEven.toFixed(1)}
                            <span className="text-[11px] font-normal text-[#78716C]">/day</span>
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-[#78716C]">Payback @ 90</p>
                          <p className="tabular-nums-mono text-lg sm:text-xl font-bold text-[#15803D]">
                            {payback90.toFixed(1)}
                            <span className="text-[11px] font-normal text-[#78716C]"> mos</span>
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-[#78716C]">Est. CapEx</p>
                          <p className="tabular-nums-mono text-lg sm:text-xl font-bold text-[#141413]">
                            ₹28.5L
                          </p>
                        </div>
                      </motion.div>
                    </>
                  )}

                  {!isLast && (
                    <motion.button
                      variants={textItemVariants}
                      type="button"
                      onClick={() => scrollToChapter(idx + 1)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#F58220] transition-colors cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5 text-[#F58220]" />
                      <span>
                        Next: {ODYSSEY_CHAPTERS[idx + 1].index}. {ODYSSEY_CHAPTERS[idx + 1].stageLabel}
                      </span>
                    </motion.button>
                  )}

                  {isLast && (
                    <motion.div
                      variants={textItemVariants}
                      className="flex flex-wrap items-center gap-4 pt-1"
                    >
                      <button
                        type="button"
                        onClick={() => scrollToSection('story')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#F58220] hover:bg-[#D96B0C] rounded-lg transition-colors cursor-pointer"
                      >
                        <span>View Pillars &amp; Economics</span>
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#57534E]">
                        <PauseMotif />
                        <span>Pure Valencia · Zero Hidden Drama</span>
                      </span>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
