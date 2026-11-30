import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Pencil,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  BRAND_PILLARS,
  COMPARISON_ROWS,
  DEFAULT_PITCH_STATE,
  DEMAND_FUNNEL,
  EditableMetric,
  FINANCIAL_CONSTANTS,
  FounderProfile,
  MENU_VARIANTS,
  MenuVariant,
  PitchDeckState,
  TERMINAL_CONFIGS,
  TerminalKey,
  formatINR,
  loadPitchState,
  resetPitchState,
  savePitchState,
} from '../data/citraahaData';
import { CitraahaLogo, PauseMotif } from './CitraahaLogo';
import { OrangeOdysseyMorphStage } from './OrangeOdysseyMorphStage';
import { VariantIllustration } from './MenuSection';
import { VersionSwitcher, ViewMode } from './VersionSwitcher';
import { HeroFloatingOrange3D } from './HeroFloatingOrange3D';
import KIOSK_IMAGE_URL from '../assets/images/citraaha_kiosk_concept_1795967776106.jpg';

interface CreativeChapter {
  id: string;
  index: string;
  stageLabel: string;
  originNote: string;
  headline: string;
  accentWord: string;
  body: string;
  humanTouch: string;
}

const CREATIVE_ODYSSEY_CHAPTERS: CreativeChapter[] = [
  {
    id: 'pres-branch',
    index: '01',
    stageLabel: 'The Branch',
    originNote: 'Egypt & South Africa',
    headline: 'Sun-kissed in',
    accentWord: 'two hemispheres.',
    body: 'Egypt in winter. South Africa in summer. Hand-picked at cool first light so natural sweetness never needs a drop of syrup.',
    humanTouch: 'Grown and selected by third-generation orchard families—never rushed by storage gas.',
  },
  {
    id: 'pres-crossing',
    index: '02',
    stageLabel: 'The Crossing',
    originNote: '4°C Sealed Cold Chain',
    headline: 'Four degrees',
    accentWord: 'from grove to gate.',
    body: 'One unbroken refrigerated corridor across oceans and skies—arriving in Hyderabad as crisp and fragrant as harvest morning.',
    humanTouch: 'Cold-chain stewards inspect peel radiance and temperature logs at every handoff.',
  },
  {
    id: 'pres-reveal',
    index: '03',
    stageLabel: 'The Glass Theater',
    originNote: 'Open-Entry Kiosk',
    headline: 'Nothing hidden.',
    accentWord: 'Everything washed.',
    body: 'Inside six feet of clear curved glass, watch the outer rinse, the clean split, and the slow cold press—zero bitter peel oil.',
    humanTouch: 'Eye-to-eye craft from real people who care for your health—never robotic vending boxes.',
  },
  {
    id: 'pres-pour',
    index: '04',
    stageLabel: 'The Human Pause',
    originNote: '30 Seconds Live',
    headline: 'A warm breath',
    accentWord: 'before boarding.',
    body: 'Liquid Valencia gold poured straight into your cup—thoughtfully balanced with almonds, soaked chia, or fresh ginger for the sky ahead.',
    humanTouch: ';: Pause. Breathe. Nourish. Fly.',
  },
];

const CREATIVE_MENU_NOTES: Record<MenuVariant['id'], string> = {
  pure: 'Pure Valencia sunlight—offered with 10 whole almonds so whole-food fiber travels with every sip.',
  'chia-basil': 'Hydrated chia and sabja seeds suspended in cold-pressed gold—clean, steady energy for dry cabin air.',
  'ginger-salt': 'Freshly pressed ginger root and trace mineral salt—a crisp, grounding lift before long-haul skies.',
};

const textStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.03 },
  },
};

const textReveal = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
  },
};

interface VisualLeftMenuCardProps {
  variant: MenuVariant;
  poeticNote: string;
  currentPrice: number;
  altPrice: number;
  altLabel: string;
  isExpanded: boolean;
  onToggleExpand: () => void;
  featured?: boolean;
}

/**
 * Visual-Left / Text-Right menu card with Framer Motion pointer-tracked 3D tilt
 * and dynamic shadow depth on hover.
 */
function VisualLeftMenuCard({
  variant,
  poeticNote,
  currentPrice,
  altPrice,
  altLabel,
  isExpanded,
  onToggleExpand,
  featured = false,
}: VisualLeftMenuCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springConfig = { stiffness: 250, damping: 24, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const sheenBg = useMotionTemplate`radial-gradient(360px circle at ${glowX}% ${glowY}%, rgba(245, 130, 32, 0.08), rgba(21, 128, 61, 0.035) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xNorm = (e.clientX - rect.left) / rect.width;
    const yNorm = (e.clientY - rect.top) / rect.height;
    pointerX.set(xNorm - 0.5);
    pointerY.set(yNorm - 0.5);
    glowX.set(xNorm * 100);
    glowY.set(yNorm * 100);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <div className="perspective-stage">
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        whileHover={{
          y: -5,
          scale: 1.008,
          boxShadow:
            '0 22px 44px -16px rgba(245, 130, 32, 0.15), 0 12px 24px -10px rgba(20, 20, 19, 0.08)',
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`relative rounded-2xl bg-white/92 border border-[#E7E5E4] hover:border-[#F58220]/70 transition-colors p-5 sm:p-6 shadow-[0_2px_10px_rgba(20,20,19,0.03)] will-change-transform ${
          featured ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center' : 'grid grid-cols-1 sm:grid-cols-12 gap-5 items-center'
        }`}
      >
        {!prefersReducedMotion && (
          <motion.div
            style={{ background: sheenBg }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-200"
            aria-hidden="true"
          />
        )}

        {/* Primary Visual strictly on the LEFT */}
        <div
          className={featured ? 'lg:col-span-5' : 'sm:col-span-5'}
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(16px)' }}
        >
          <VariantIllustration variant={variant.id} />
        </div>

        {/* Crisp Creative Copy on the RIGHT */}
        <div
          className={`relative space-y-3 ${featured ? 'lg:col-span-7 lg:pl-2' : 'sm:col-span-7'}`}
          style={prefersReducedMotion ? undefined : { transform: 'translateZ(10px)' }}
        >
          <div className="flex items-center justify-between text-xs text-[#57534E]">
            <span className="font-semibold text-[#F58220]">{variant.rankTag}</span>
            <span className="tabular-nums-mono">
              {variant.volume} · {variant.mixPercent}
            </span>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              className={`font-display font-bold text-[#141413] ${
                featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {variant.name}
            </h3>
            <div className="flex items-baseline gap-2.5">
              <span className="tabular-nums-mono text-2xl font-bold text-[#141413]">
                {formatINR(currentPrice)}
              </span>
              <span className="tabular-nums-mono text-xs text-[#78716C]">
                {altLabel} {formatINR(altPrice)}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">{poeticNote}</p>

          <div className="pt-2 border-t border-[#E7E5E4] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#57534E]">
              <span className="font-medium text-[#15803D]">{variant.highlights[0]}</span>
              <span aria-hidden="true">·</span>
              <span>{variant.highlights[1]}</span>
            </div>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#141413] hover:text-[#F58220] transition-colors cursor-pointer"
            >
              <span>{isExpanded ? 'Hide Notes' : 'Fiber Notes'}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {isExpanded && (
            <div className="pt-2.5 border-t border-[#E7E5E4] space-y-1.5 text-xs text-[#57534E]">
              <p className="leading-relaxed">
                <span className="font-semibold text-[#15803D]">Fiber balance: </span>
                {variant.fiberNote}
              </p>
              <ul className="space-y-0.5">
                {variant.ingredients.map((ing) => (
                  <li key={ing}>· {ing}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
}

interface PresentationViewProps {
  terminal: TerminalKey;
  onTerminalChange: (key: TerminalKey) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export function PresentationView({
  terminal,
  onTerminalChange,
  viewMode,
  onViewModeChange,
}: PresentationViewProps) {
  // Hero scroll-controlled 3D camera ref
  const heroSectionRef = useRef<HTMLElement>(null);

  // Odyssey scroll state
  const odysseyRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);

  // Interactive states
  const [expandedMenuId, setExpandedMenuId] = useState<MenuVariant['id'] | null>(null);
  const [dailyCups, setDailyCups] = useState<number>(90);
  const [craftImgError, setCraftImgError] = useState(false);
  const [kioskImgError, setKioskImgError] = useState(false);

  // Shared live browser-editable pitch state
  const [pitchState, setPitchState] = useState<PitchDeckState>(() => loadPitchState());
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [savedToast, setSavedToast] = useState<string>('');

  useEffect(() => {
    savePitchState(pitchState);
  }, [pitchState]);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });

  const { scrollYProgress } = useScroll({
    target: odysseyRef,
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
        CREATIVE_ODYSSEY_CHAPTERS.length - 1,
        Math.max(0, Math.round(latest * (CREATIVE_ODYSSEY_CHAPTERS.length - 1)))
      );
      setActiveChapter((prev) => (prev === nearest ? prev : nearest));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToChapter = (index: number) => {
    const el = chapterRefs.current[index];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showNotice = (msg: string) => {
    setSavedToast(msg);
    window.setTimeout(() => {
      setSavedToast((prev) => (prev === msg ? '' : prev));
    }, 2400);
  };

  const handleMetricChange = (
    id: string,
    field: keyof Omit<EditableMetric, 'id'>,
    value: string
  ) => {
    setPitchState((prev) => ({
      ...prev,
      editableMetrics: prev.editableMetrics.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleFounderChange = (field: keyof FounderProfile, value: string) => {
    setPitchState((prev) => ({
      ...prev,
      founderProfile: { ...prev.founderProfile, [field]: value },
    }));
  };

  const handleToggleEdit = () => {
    if (isEditing) {
      setIsEditing(false);
      showNotice('Saved in browser');
    } else {
      setIsEditing(true);
    }
  };

  const handleResetDefaults = () => {
    resetPitchState();
    setPitchState(DEFAULT_PITCH_STATE);
    showNotice('Defaults restored');
  };

  // Financial math synced to active terminal
  const term = TERMINAL_CONFIGS[terminal];
  const avgCM = term.avgPrice - FINANCIAL_CONSTANTS.weightedVarCost;
  const breakEven = FINANCIAL_CONSTANTS.dailyFixed / avgCM;
  const profit90 = 90 * avgCM * 30 - FINANCIAL_CONSTANTS.monthlyFixed;
  const payback90 = FINANCIAL_CONSTANTS.capex / profit90;

  const dailyRev = dailyCups * term.avgPrice;
  const monthlyRev = dailyRev * 30;
  const monthlyProfit = dailyCups * avgCM * 30 - FINANCIAL_CONSTANTS.monthlyFixed;
  const paybackMonths = monthlyProfit > 0 ? FINANCIAL_CONSTANTS.capex / monthlyProfit : null;

  const funnelWidths = ['100%', '52%', '28%', '14%'];

  return (
    <div id="pres-top" className="min-h-screen bg-[#FFFFFF] text-[#141413]">
      {/* NO STICKY NAV MENU — Only always-visible top-left brand logo + top-right version switcher */}
      <a
        href="#pres-top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        aria-label="Citraaha presentation top"
        className="fixed top-4 left-4 sm:top-5 sm:left-8 z-50 inline-flex items-center px-3.5 py-2 rounded-xl bg-white/94 border border-[#E7E5E4] shadow-[0_2px_14px_rgba(20,20,19,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220]"
      >
        <CitraahaLogo height={24} />
      </a>

      <div className="fixed top-4 right-4 sm:top-5 sm:right-8 z-50">
        <VersionSwitcher mode={viewMode} onChange={onViewModeChange} />
      </div>

      {/* ===================================================================== */}
      {/* ACT 01: FLOATING 3D ORANGE HERO (VISUAL LEFT, CREATIVE COPY RIGHT)    */}
      {/* ===================================================================== */}
      <section
        ref={heroSectionRef}
        className="relative min-h-screen w-full overflow-hidden bg-milky-mesh-hero flex flex-col justify-between"
      >
        {/* Top breathing space beneath fixed logo & switcher */}
        <div className="h-20 sm:h-24 shrink-0" aria-hidden="true" />

        {/* Balanced Z-Pattern Split: Photorealistic Floating 3D Orange LEFT, Creative Copy RIGHT */}
        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-8 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex items-center justify-center">
            <HeroFloatingOrange3D scrollProgress={heroScrollProgress} />
          </div>

          <motion.div
            variants={textStagger}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 w-full max-w-[560px] lg:ml-auto space-y-6"
          >
            <motion.div
              variants={textReveal}
              className="flex items-center gap-2 text-xs sm:text-sm text-[#57534E]"
            >
              <PauseMotif />
              <span className="font-semibold text-[#141413]">Airport Citrus Theater</span>
              <span aria-hidden="true">·</span>
              <span>Hyderabad Concourse Pitch</span>
            </motion.div>

            <motion.h1
              variants={textReveal}
              className="font-display font-bold tracking-[-0.03em] text-[#141413] leading-[1.05] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.1rem)' }}
            >
              Thirty seconds of sunlight{' '}
              <span className="text-[#F58220]">before thirty thousand feet.</span>
            </motion.h1>

            <motion.p
              variants={textReveal}
              className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-lg"
            >
              Real Valencias. Warm human hands. Zero secrets—cold-pressed live right at your
              departure gate.
            </motion.p>

            <motion.div variants={textReveal} className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => scrollToId('pres-odyssey')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#F58220] hover:bg-[#D96B0C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220]"
              >
                <span>Begin the Story</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('pres-numbers')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#F58220] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Jump to Economics</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Z-Pattern Bottom Baseline Proof Strip (Full Width) */}
        <div className="relative z-10 border-t border-[#E7E5E4]/85 bg-white/90">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-[11px] font-medium text-[#78716C]">Entry Pour ({term.label})</p>
              <p className="tabular-nums-mono text-xl sm:text-2xl font-bold text-[#F58220]">
                {formatINR(term.prices[0])}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#78716C]">Daily Break-Even</p>
              <p className="tabular-nums-mono text-xl sm:text-2xl font-bold text-[#141413]">
                {breakEven.toFixed(1)}
                <span className="text-xs font-normal text-[#78716C]"> cups</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#78716C]">Payback @ 90/day</p>
              <p className="tabular-nums-mono text-xl sm:text-2xl font-bold text-[#15803D]">
                {payback90.toFixed(1)}
                <span className="text-xs font-normal text-[#78716C]"> mos</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#78716C]">Concourse Footprint</p>
              <p className="tabular-nums-mono text-xl sm:text-2xl font-bold text-[#141413]">
                80 sq ft <span className="text-xs font-normal text-[#78716C]">· ₹15L CapEx</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT 02: SCROLL-MORPHING ODYSSEY (VISUAL ON LEFT, POETIC TEXT ON RIGHT) */}
      {/* ===================================================================== */}
      <div id="pres-odyssey" ref={odysseyRef} className="relative bg-milky-mesh border-t border-[#E7E5E4]">
        {/* Sticky full-viewport morphing visual anchored strictly on the LEFT */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-8 flex items-start pt-16 lg:pt-0 lg:items-center justify-center lg:justify-start">
            <div className="w-[min(420px,88vw)] h-[42vh] lg:w-[52%] lg:max-w-[650px] lg:h-[82vh] lg:max-h-[650px] flex items-center justify-center">
              <OrangeOdysseyMorphStage progress={smoothProgress} />
            </div>
          </div>

          {/* Mobile readability veil below upper visual; desktop stays crisp visual-left / text-right */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[60vh] bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/95 to-transparent lg:hidden"
            aria-hidden="true"
          />

          {/* Compact bottom chapter scrubber dock */}
          <div className="no-print absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 w-[min(640px,92vw)] flex flex-col items-center pointer-events-auto">
            <button
              type="button"
              onClick={() => setDockCollapsed((prev) => !prev)}
              className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium text-[#57534E] hover:text-[#141413] bg-white border border-[#E7E5E4] rounded-md transition-colors cursor-pointer"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Show Journey</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Hide Journey</span>
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="w-full rounded-xl bg-white border border-[#E7E5E4] p-1.5 shadow-sm">
                <div className="grid grid-cols-4 gap-1" role="tablist" aria-label="Odyssey chapters">
                  {CREATIVE_ODYSSEY_CHAPTERS.map((ch, idx) => {
                    const isActive = activeChapter === idx;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => scrollToChapter(idx)}
                        className={`px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-pointer ${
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
                          {ch.index}
                        </span>
                        <span className="block text-[11px] sm:text-xs font-semibold truncate">
                          {ch.stageLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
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

        {/* Short Creative Narrative Chapters scrolling cleanly on the RIGHT */}
        <div className="relative z-20 -mt-[100vh] pointer-events-none">
          {CREATIVE_ODYSSEY_CHAPTERS.map((chapter, idx) => {
            const isLast = idx === CREATIVE_ODYSSEY_CHAPTERS.length - 1;
            return (
              <section
                key={chapter.id}
                id={chapter.id}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                className="min-h-[90vh] sm:min-h-[94vh] flex items-end pb-24 lg:items-center lg:py-24"
              >
                <div className="max-w-[1280px] mx-auto px-5 sm:px-8 w-full flex justify-end">
                  <motion.div
                    variants={textStagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.35 }}
                    className="w-full lg:w-[44%] max-w-[500px] pointer-events-auto space-y-5"
                  >
                    <motion.div
                      variants={textReveal}
                      className="flex items-center gap-2 text-xs sm:text-sm text-[#57534E]"
                    >
                      <span className="tabular-nums-mono font-semibold text-[#F58220]">
                        {chapter.index} / 04
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#141413]">{chapter.stageLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.originNote}</span>
                    </motion.div>

                    <motion.h2
                      variants={textReveal}
                      className="font-display font-bold tracking-[-0.03em] text-[#141413] leading-[1.06] text-balance"
                      style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
                    >
                      {chapter.headline}{' '}
                      <span className="text-[#F58220]">{chapter.accentWord}</span>
                    </motion.h2>

                    <motion.p
                      variants={textReveal}
                      className="text-[15px] sm:text-base text-[#57534E] leading-relaxed"
                    >
                      {chapter.body}
                    </motion.p>

                    <motion.div
                      variants={textReveal}
                      className="rounded-xl bg-white/92 border border-[#E7E5E4] p-4 sm:p-5"
                    >
                      <p className="text-xs font-semibold text-[#15803D] mb-1">Human Pulse</p>
                      <p className="text-sm text-[#141413] leading-relaxed">{chapter.humanTouch}</p>
                    </motion.div>

                    {!isLast ? (
                      <motion.button
                        variants={textReveal}
                        type="button"
                        onClick={() => scrollToChapter(idx + 1)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#F58220] transition-colors cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5 text-[#F58220]" />
                        <span>
                          Next: {CREATIVE_ODYSSEY_CHAPTERS[idx + 1].index}.{' '}
                          {CREATIVE_ODYSSEY_CHAPTERS[idx + 1].stageLabel}
                        </span>
                      </motion.button>
                    ) : (
                      <motion.button
                        variants={textReveal}
                        type="button"
                        onClick={() => scrollToId('pres-human')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#F58220] hover:bg-[#D96B0C] rounded-lg transition-colors cursor-pointer"
                      >
                        <span>Why Humans Matter</span>
                        <ArrowDown className="w-4 h-4" />
                      </motion.button>
                    )}
                  </motion.div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* ACT 03: HUMAN-CENTRIC HEALTH CARE (PHOTO LEFT, MANIFESTO RIGHT)       */}
      {/* ===================================================================== */}
      <section
        id="pres-human"
        className="py-16 sm:py-24 bg-milky-mesh-alt border-t border-[#E7E5E4]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-16">
          {/* Asymmetric 7/5 Visual-Left Split */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
          >
            {/* Visual strictly on LEFT */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#E7E5E4] bg-[#F5F1EB] min-h-[280px] sm:min-h-[380px]">
              {!craftImgError ? (
                <img
                  src={KIOSK_IMAGE_URL}
                  alt="Citraaha open walk-in airport citrus kiosk with a barista cold-pressing fresh Valencia oranges live behind curved clear glass and a suspended citrus halo"
                  referrerPolicy="no-referrer"
                  onError={() => setCraftImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <CitraahaLogo height={32} />
                  <p className="mt-2 text-xs text-[#57534E]">Human-Centric Live Citrus Craft</p>
                </div>
              )}
            </div>

            {/* Creative Thesis strictly on RIGHT */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2 space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#15803D]">
                  Core Principle · Health &amp; Humanity
                </p>
                <h2 className="font-display text-3xl sm:text-[40px] font-bold tracking-[-0.03em] text-[#141413] leading-[1.08] text-balance">
                  Machines dispense. <span className="text-[#F58220]">Humans care.</span>
                </h2>
                <p className="text-[15px] sm:text-base text-[#57534E] leading-relaxed">
                  Terminals surround travelers with humming metal boxes that drop bottled sugar
                  without a heartbeat. We built Citraaha because we genuinely care for your
                  health—real people looking you in the eye as they wash, press, and hand you
                  living fruit.
                </p>
              </div>

              <div className="pt-6 border-t border-[#E7E5E4] grid grid-cols-3 gap-4">
                <div>
                  <p className="tabular-nums-mono text-2xl font-bold text-[#F58220]">100%</p>
                  <p className="text-xs text-[#57534E]">Human-served</p>
                </div>
                <div>
                  <p className="tabular-nums-mono text-2xl font-bold text-[#15803D]">Zero</p>
                  <p className="text-xs text-[#57534E]">Robotic vending</p>
                </div>
                <div>
                  <p className="tabular-nums-mono text-2xl font-bold text-[#141413]">30s</p>
                  <p className="text-xs text-[#57534E]">Visible pour</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Alternative Asymmetric 12-Col Pillar Rhythm (7+5 then 5+7) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {BRAND_PILLARS.map((pillar, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className={`${spanClass} rounded-2xl bg-white/90 border border-[#E7E5E4] p-6 sm:p-7 flex flex-col justify-between gap-3`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold text-[#141413]">
                      {pillar.title}
                    </h3>
                    <span className="tabular-nums-mono text-xs font-semibold text-[#F58220] shrink-0">
                      {pillar.number}
                    </span>
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed max-w-xl">
                    {pillar.summary}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT 04: SIGNATURE TRIO (VISUAL-LEFT ASYMMETRIC + 3D HOVER TILT)       */}
      {/* ===================================================================== */}
      <section
        id="pres-menu"
        className="py-16 sm:py-24 bg-milky-mesh border-t border-[#E7E5E4]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          {/* Z-Pattern Header: Context Left, Switcher + Short Copy Right */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#F58220]">
                Fiber-Conscious Menu · Zero Added Sugar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
                Three pours built for cabin altitude.
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-2.5">
              <div
                className="inline-flex items-center p-1 rounded-lg bg-white border border-[#E7E5E4]"
                role="group"
                aria-label="Select terminal pricing"
              >
                <button
                  type="button"
                  onClick={() => onTerminalChange('domestic')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    terminal === 'domestic'
                      ? 'bg-[#F58220] text-white'
                      : 'text-[#57534E] hover:text-[#141413]'
                  }`}
                >
                  Domestic
                </button>
                <button
                  type="button"
                  onClick={() => onTerminalChange('international')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    terminal === 'international'
                      ? 'bg-[#F58220] text-white'
                      : 'text-[#57534E] hover:text-[#141413]'
                  }`}
                >
                  International
                </button>
              </div>
              <p className="text-xs text-[#57534E] max-w-md lg:text-right">
                Juicing leaves fiber behind—so we invite it back with whole almonds, hydrated chia,
                and fresh ginger.
              </p>
            </div>
          </div>

          {/* Asymmetric Visual-Left Showcase: Flagship full-width hero card + 2 balanced visual-left cards */}
          <div className="space-y-6">
            <VisualLeftMenuCard
              variant={MENU_VARIANTS[0]}
              poeticNote={CREATIVE_MENU_NOTES[MENU_VARIANTS[0].id]}
              currentPrice={term.prices[MENU_VARIANTS[0].priceIndex]}
              altPrice={term.altPrices[MENU_VARIANTS[0].priceIndex]}
              altLabel={term.altLabel}
              isExpanded={expandedMenuId === MENU_VARIANTS[0].id}
              onToggleExpand={() =>
                setExpandedMenuId(
                  expandedMenuId === MENU_VARIANTS[0].id ? null : MENU_VARIANTS[0].id
                )
              }
              featured
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {MENU_VARIANTS.slice(1).map((variant) => (
                <VisualLeftMenuCard
                  key={variant.id}
                  variant={variant}
                  poeticNote={CREATIVE_MENU_NOTES[variant.id]}
                  currentPrice={term.prices[variant.priceIndex]}
                  altPrice={term.altPrices[variant.priceIndex]}
                  altLabel={term.altLabel}
                  isExpanded={expandedMenuId === variant.id}
                  onToggleExpand={() =>
                    setExpandedMenuId(expandedMenuId === variant.id ? null : variant.id)
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT 05: CONCOURSE ECONOMICS (VISUAL SIMULATOR LEFT, NUMBERS RIGHT)    */}
      {/* ===================================================================== */}
      <section
        id="pres-numbers"
        className="py-16 sm:py-24 bg-milky-mesh-alt border-t border-[#E7E5E4]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#F58220]">
                Concourse Unit Economics &amp; Payback
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
                Fast pour. Faster payback.
              </h2>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex items-center p-1 rounded-lg bg-white border border-[#E7E5E4]"
                role="group"
                aria-label="Select terminal financial model"
              >
                <button
                  type="button"
                  onClick={() => onTerminalChange('domestic')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    terminal === 'domestic'
                      ? 'bg-[#F58220] text-white'
                      : 'text-[#57534E] hover:text-[#141413]'
                  }`}
                >
                  Domestic
                </button>
                <button
                  type="button"
                  onClick={() => onTerminalChange('international')}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    terminal === 'international'
                      ? 'bg-[#F58220] text-white'
                      : 'text-[#57534E] hover:text-[#141413]'
                  }`}
                >
                  International
                </button>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E7E5E4] bg-white hover:border-[#141413] text-xs font-semibold text-[#141413] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Export PDF</span>
              </button>
            </div>
          </div>

          {/* Visual Simulator & Demand Funnel on LEFT, Financial Tables on RIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Interactive Visual Controls & Proportional Demand Bars */}
            <div className="lg:col-span-6 space-y-6">
              {/* Live Volume Simulator */}
              <div className="rounded-2xl bg-white/92 border border-[#E7E5E4] p-6 sm:p-7 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#15803D]">Interactive Stress-Test</p>
                    <h3 className="font-display text-xl font-bold text-[#141413] mt-0.5">
                      Live Daily Volume Simulator
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="tabular-nums-mono text-2xl font-bold text-[#F58220]">
                      {dailyCups}
                    </span>
                    <span className="block text-[11px] text-[#78716C]">cups / day</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-[#78716C] mb-2 tabular-nums-mono">
                    <span>45</span>
                    <span>60</span>
                    <span>90 Base</span>
                    <span>108</span>
                    <span>150 Peak</span>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={150}
                    step={1}
                    value={dailyCups}
                    onChange={(e) => setDailyCups(Number(e.target.value))}
                    className="citrus-slider"
                    aria-label="Simulate daily cup volume"
                  />
                </div>

                <div className="grid grid-cols-2 gap-5 pt-2 border-t border-[#E7E5E4]">
                  <div>
                    <p className="text-xs text-[#78716C]">Daily Revenue</p>
                    <p className="tabular-nums-mono text-xl font-bold text-[#141413]">
                      {formatINR(dailyRev)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#78716C]">Monthly Revenue (30d)</p>
                    <p className="tabular-nums-mono text-xl font-bold text-[#141413]">
                      {formatINR(monthlyRev)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#78716C]">Monthly Operating Profit</p>
                    <p
                      className={`tabular-nums-mono text-xl font-bold ${
                        monthlyProfit >= 0 ? 'text-[#15803D]' : 'text-red-600'
                      }`}
                    >
                      {formatINR(monthlyProfit)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#78716C]">CapEx Payback (₹15L)</p>
                    <p className="tabular-nums-mono text-xl font-bold text-[#F58220]">
                      {paybackMonths !== null ? `${paybackMonths.toFixed(1)} mos` : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Visual Proportional Departure-Gate Demand Funnel */}
              <div className="rounded-2xl bg-white/92 border border-[#E7E5E4] p-6 sm:p-7 space-y-4">
                <p className="text-xs font-semibold text-[#57534E]">
                  Departure-Gate Demand Funnel
                </p>
                <div className="space-y-3.5">
                  {DEMAND_FUNNEL.map((item, idx) => (
                    <div key={item.step} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <span className="text-[#57534E] font-medium">{item.step}</span>
                        <span
                          className={`tabular-nums-mono font-bold text-sm ${
                            item.accent === 'orange'
                              ? 'text-[#F58220]'
                              : item.accent === 'mint'
                              ? 'text-[#15803D]'
                              : 'text-[#141413]'
                          }`}
                        >
                          {item.value}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F3EFEA] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.accent === 'orange'
                              ? 'bg-[#F58220]'
                              : item.accent === 'mint'
                              ? 'bg-[#15803D]'
                              : 'bg-[#141413]/75'
                          }`}
                          style={{ width: funnelWidths[idx] }}
                        />
                      </div>
                      <p className="text-[11px] text-[#78716C]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Structured Scenario Table, Fixed Cost Baseline & Competitive Edge */}
            <div className="lg:col-span-6 space-y-6">
              {/* Unit Economics Compact Bar */}
              <div className="rounded-2xl bg-white/92 border border-[#E7E5E4] p-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-[11px] text-[#78716C]">Avg Price</p>
                  <p className="tabular-nums-mono text-lg font-bold text-[#F58220]">
                    {formatINR(term.avgPrice)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#78716C]">Variable Cost</p>
                  <p className="tabular-nums-mono text-lg font-bold text-[#141413]">₹113</p>
                </div>
                <div>
                  <p className="text-[11px] text-[#78716C]">Contribution</p>
                  <p className="tabular-nums-mono text-lg font-bold text-[#15803D]">
                    {formatINR(avgCM)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#78716C]">Break-Even</p>
                  <p className="tabular-nums-mono text-lg font-bold text-[#141413]">
                    {breakEven.toFixed(1)}/d
                  </p>
                </div>
              </div>

              {/* Scenario Table */}
              <div className="overflow-x-auto rounded-2xl border border-[#E7E5E4] bg-white/95">
                <table className="w-full text-left border-collapse min-w-[460px]">
                  <thead>
                    <tr className="border-b border-[#E7E5E4] bg-[#FAF8F5] text-xs font-semibold text-[#57534E]">
                      <th className="py-3 px-4">Scenario ({term.label})</th>
                      <th className="py-3 px-4 text-right">Monthly Rev</th>
                      <th className="py-3 px-4 text-right">Profit</th>
                      <th className="py-3 px-4 text-right">Payback</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E5E4] text-sm tabular-nums-mono">
                    {FINANCIAL_CONSTANTS.scenarios.map((row) => {
                      const mRev = row.cups * term.avgPrice * 30;
                      const mProfit = row.cups * avgCM * 30 - FINANCIAL_CONSTANTS.monthlyFixed;
                      const pb =
                        mProfit > 0 ? `${(FINANCIAL_CONSTANTS.capex / mProfit).toFixed(1)} mos` : 'N/A';
                      return (
                        <tr
                          key={row.name}
                          className={row.highlight ? 'bg-[#FFF7EE]' : 'bg-white'}
                        >
                          <td className="py-3 px-4 font-sans font-semibold text-[#141413]">
                            {row.name}{' '}
                            <span className="text-xs font-normal text-[#78716C]">
                              ({row.cups}/d)
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right text-[#141413]">{formatINR(mRev)}</td>
                          <td className="py-3 px-4 text-right font-semibold text-[#15803D]">
                            {formatINR(mProfit)}
                          </td>
                          <td className="py-3 px-4 text-right font-semibold text-[#F58220]">
                            {pb}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Fixed Cost Baseline */}
              <div className="rounded-2xl bg-white/92 border border-[#E7E5E4] p-6">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="font-display text-base font-bold text-[#141413]">
                    Fixed Monthly Overhead
                  </h3>
                  <span className="tabular-nums-mono text-base font-bold text-[#D96B0C]">
                    {formatINR(FINANCIAL_CONSTANTS.monthlyFixed)}
                  </span>
                </div>
                <dl className="space-y-2 text-xs sm:text-sm">
                  {FINANCIAL_CONSTANTS.fixedBreakdown.map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between gap-3 pb-2 border-b border-[#E7E5E4] last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#57534E]">{item.label}</dt>
                      <dd className="tabular-nums-mono font-semibold text-[#141413] shrink-0">
                        {formatINR(item.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Compact Competitive Gate Comparison */}
          <div className="overflow-x-auto rounded-2xl border border-[#E7E5E4] bg-white/95">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b border-[#E7E5E4] bg-[#FAF8F5] text-xs font-semibold text-[#57534E]">
                  <th className="py-3.5 px-5">Why Citraaha Wins</th>
                  <th className="py-3.5 px-5 text-[#F58220]">Citraaha: Live Kiosk</th>
                  <th className="py-3.5 px-5">Packaged / Vending</th>
                  <th className="py-3.5 px-5">Airport Cafés</th>
                  <th className="py-3.5 px-5">Lounges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E4] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-3.5 px-5 font-semibold text-[#141413]">{row.criterion}</td>
                    <td
                      className={`py-3.5 px-5 font-semibold ${
                        row.isPriceRow ? 'tabular-nums-mono text-[#F58220]' : 'text-[#15803D]'
                      }`}
                    >
                      {row.isPriceRow
                        ? `${formatINR(term.prices[0])}–${formatINR(term.prices[2])}`
                        : row.citraaha}
                    </td>
                    <td className="py-3.5 px-5 text-[#57534E] tabular-nums-mono">{row.packaged}</td>
                    <td className="py-3.5 px-5 text-[#57534E] tabular-nums-mono">{row.cafes}</td>
                    <td className="py-3.5 px-5 text-[#57534E] tabular-nums-mono">{row.lounges}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT 06: KIOSK ARCHITECTURE (RENDER LEFT, STORY RIGHT) & FOUNDER       */}
      {/* ===================================================================== */}
      <section
        id="pres-kiosk"
        className="py-16 sm:py-24 bg-milky-mesh border-t border-[#E7E5E4]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          {/* Header + Live Inline Edit Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#F58220]">
                80 sq ft Concourse Architecture &amp; Leadership
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
                Open to welcome. Six feet tall to glow.
              </h2>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
              {savedToast && (
                <span className="text-xs font-medium text-[#15803D]">{savedToast}</span>
              )}
              <button
                type="button"
                onClick={handleToggleEdit}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  isEditing
                    ? 'bg-[#15803D] text-white border-[#15803D] hover:bg-[#166534]'
                    : 'bg-white text-[#141413] border-[#E7E5E4] hover:border-[#F58220] hover:text-[#D96B0C]'
                }`}
              >
                {isEditing ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Done Editing</span>
                  </>
                ) : (
                  <>
                    <Pencil className="w-4 h-4" />
                    <span>Edit Pitch Details</span>
                  </>
                )}
              </button>

              {isEditing && (
                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#57534E] bg-white border border-[#E7E5E4] hover:border-[#141413] hover:text-[#141413] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              )}
            </div>
          </div>

          {/* Kiosk Visual strictly on LEFT, Architectural Story on RIGHT */}
          <div className="rounded-2xl bg-white/95 border border-[#E7E5E4] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] bg-[#F4F0E8]">
              {!kioskImgError ? (
                <img
                  src={KIOSK_IMAGE_URL}
                  alt="Citraaha airport island kiosk with open walk-in oak side, opposite 6-foot rising curved glass wall, twin cold-press juicers, and suspended glowing citrus halo"
                  referrerPolicy="no-referrer"
                  onError={() => setKioskImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <CitraahaLogo height={32} />
                  <p className="mt-2 text-xs text-[#57534E]">Walk-In 6 ft Glass Kiosk Concept</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#E7E5E4]">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#15803D]">Designed for Flow</p>
                <h3 className="font-display text-2xl font-bold text-[#141413] leading-snug">
                  A beacon of calm transparency in a rushing concourse.
                </h3>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E7E5E4] text-sm">
                <div>
                  <p className="font-semibold text-[#141413]">Barrier-Free Walk-In Side</p>
                  <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                    Warm oak floor welcomes rollaboard travelers right up to the press—zero walls
                    between guest and craft.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#141413]">6 ft Rising Curved Glass</p>
                  <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                    The opposite flank sweeps up to six feet in tempered glass and brushed brass,
                    protecting hygiene while keeping every step visible.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#141413]">Suspended Citrus Halo</p>
                  <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                    A warm glowing citrus-wheel canopy acts as an unmistakable gate landmark from
                    across the terminal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Editable Terminal Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pitchState.editableMetrics.map((metric) => (
              <div
                key={metric.id}
                className={`rounded-2xl p-6 border transition-colors ${
                  isEditing ? 'bg-[#FFFDF9] border-[#F58220]' : 'bg-white/92 border-[#E7E5E4]'
                }`}
              >
                {isEditing ? (
                  <div className="space-y-2.5">
                    <input
                      aria-label="Metric title"
                      type="text"
                      value={metric.label}
                      onChange={(e) => handleMetricChange(metric.id, 'label', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-2.5 py-1 text-xs font-semibold text-[#141413] bg-white focus:outline-none focus:ring-2 focus:ring-[#F58220]"
                    />
                    <input
                      aria-label="Metric value"
                      type="text"
                      value={metric.value}
                      onChange={(e) => handleMetricChange(metric.id, 'value', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-2.5 py-1 tabular-nums-mono text-xl font-bold text-[#F58220] bg-white focus:outline-none focus:ring-2 focus:ring-[#F58220]"
                    />
                    <input
                      aria-label="Metric subtitle"
                      type="text"
                      value={metric.unitNote}
                      onChange={(e) => handleMetricChange(metric.id, 'unitNote', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-2.5 py-1 text-xs text-[#57534E] bg-white focus:outline-none focus:ring-2 focus:ring-[#F58220]"
                    />
                    <textarea
                      aria-label="Metric note"
                      rows={2}
                      value={metric.context}
                      onChange={(e) => handleMetricChange(metric.id, 'context', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-2.5 py-1 text-xs text-[#57534E] bg-white focus:outline-none focus:ring-2 focus:ring-[#F58220]"
                    />
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#78716C]">{metric.label}</p>
                    <p className="tabular-nums-mono text-2xl sm:text-3xl font-bold text-[#141413]">
                      {metric.value}
                    </p>
                    <p className="text-xs font-medium text-[#D96B0C]">{metric.unitNote}</p>
                    <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed pt-1">
                      {metric.context}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Founder Spotlight — Srinivas Majji (Identity Left, Story & Quote Right) */}
          <div
            className={`rounded-2xl border p-6 sm:p-8 transition-colors ${
              isEditing ? 'bg-[#FFFDF9] border-[#F58220]' : 'bg-white/95 border-[#E7E5E4]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#141413] text-white flex items-center justify-center font-display text-lg font-bold shrink-0">
                    {isEditing ? (
                      <input
                        aria-label="Founder initials"
                        type="text"
                        maxLength={3}
                        value={pitchState.founderProfile.initials}
                        onChange={(e) =>
                          handleFounderChange('initials', e.target.value.toUpperCase())
                        }
                        className="w-10 text-center bg-transparent text-white font-display text-lg font-bold focus:outline-none border-b border-[#F58220]"
                      />
                    ) : (
                      pitchState.founderProfile.initials
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#F58220]">Founder</p>
                    {isEditing ? (
                      <input
                        aria-label="Founder name"
                        type="text"
                        value={pitchState.founderProfile.name}
                        onChange={(e) => handleFounderChange('name', e.target.value)}
                        className="w-full rounded-md border border-[#E7E5E4] px-2 py-0.5 font-display text-lg font-bold text-[#141413]"
                      />
                    ) : (
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141413]">
                        {pitchState.founderProfile.name}
                      </h3>
                    )}
                  </div>
                </div>

                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      aria-label="Founder role"
                      type="text"
                      value={pitchState.founderProfile.role}
                      onChange={(e) => handleFounderChange('role', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-2.5 py-1 text-xs font-medium text-[#141413]"
                    />
                    <input
                      aria-label="Founder location"
                      type="text"
                      value={pitchState.founderProfile.location}
                      onChange={(e) => handleFounderChange('location', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-2.5 py-1 text-xs text-[#57534E]"
                    />
                    <input
                      aria-label="Founder LinkedIn URL"
                      type="url"
                      value={pitchState.founderProfile.linkedinUrl}
                      onChange={(e) => handleFounderChange('linkedinUrl', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-2.5 py-1 text-xs text-[#57534E]"
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-[#141413]">
                      {pitchState.founderProfile.role}
                    </p>
                    <p className="text-xs text-[#57534E]">{pitchState.founderProfile.location}</p>
                    <a
                      href={pitchState.founderProfile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#F58220] transition-colors pt-1"
                    >
                      <span>Connect on LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="lg:col-span-8 space-y-3 lg:border-l lg:border-[#E7E5E4] lg:pl-8">
                {isEditing ? (
                  <div className="space-y-2.5">
                    <textarea
                      aria-label="Founder bio"
                      rows={2}
                      value={pitchState.founderProfile.bio}
                      onChange={(e) => handleFounderChange('bio', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-3 py-1.5 text-sm text-[#141413]"
                    />
                    <textarea
                      aria-label="Founder quote"
                      rows={2}
                      value={pitchState.founderProfile.conviction}
                      onChange={(e) => handleFounderChange('conviction', e.target.value)}
                      className="w-full rounded-md border border-[#E7E5E4] px-3 py-1.5 text-sm text-[#141413]"
                    />
                  </div>
                ) : (
                  <>
                    <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                      {pitchState.founderProfile.bio}
                    </p>
                    <blockquote className="font-display text-lg sm:text-xl font-semibold text-[#141413] leading-snug">
                      &ldquo;{pitchState.founderProfile.conviction}&rdquo;
                    </blockquote>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Milky-White Closing Footer */}
      <footer className="border-t border-[#E7E5E4] bg-milky-mesh-alt py-10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <CitraahaLogo height={26} />
            <p className="text-xs sm:text-sm text-[#57534E] flex items-center gap-2">
              <PauseMotif />
              <span>Thirty seconds of sunlight before thirty thousand feet.</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#57534E]">
            <button
              type="button"
              onClick={() => scrollToId('pres-odyssey')}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Odyssey
            </button>
            <button
              type="button"
              onClick={() => scrollToId('pres-human')}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Human Care
            </button>
            <button
              type="button"
              onClick={() => scrollToId('pres-menu')}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => scrollToId('pres-numbers')}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Economics
            </button>
            <a
              href="https://www.linkedin.com/in/sreenivasmajji"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#141413] hover:text-[#F58220] transition-colors"
            >
              Srinivas Majji · LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
