import React, { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  MENU_VARIANTS,
  MenuVariant,
  TERMINAL_CONFIGS,
  TerminalKey,
  formatINR,
} from '../data/citraahaData';

export function VariantIllustration({ variant }: { variant: MenuVariant['id'] }) {
  return (
    <div className="relative w-full aspect-[4/3] rounded-xl bg-milky-mesh border border-[#E7E5E4] flex items-center justify-center overflow-hidden p-4">
      {variant === 'pure' && (
        <svg viewBox="0 0 360 300" fill="none" className="h-full w-auto" role="img" aria-label="Pure Squeeze 250 ml cold-pressed orange juice">
          <defs>
            <linearGradient id="pureJuiceWhite" x1="135" y1="84" x2="225" y2="255" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD166" />
              <stop offset="50%" stopColor="#F58220" />
              <stop offset="100%" stopColor="#C84B00" />
            </linearGradient>
          </defs>
          <circle cx="176" cy="160" r="96" fill="#F58220" fillOpacity="0.08" />
          <ellipse cx="176" cy="64" rx="54" ry="10" fill="#FFFFFF" stroke="#141413" strokeOpacity="0.45" strokeWidth="1.6" />
          <path d="M126 94 C144 102, 208 102, 226 94 L214 248 C212 258, 196 264, 176 264 C156 264, 140 258, 138 248 Z" fill="url(#pureJuiceWhite)" />
          <ellipse cx="176" cy="94" rx="50" ry="8.5" fill="#FFD166" />
          <path d="M122 64 L135 250 C137 262, 154 269, 176 269 C198 269, 215 262, 217 250 L230 64" fill="#FFFFFF" fillOpacity="0.16" stroke="#141413" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M135 80 L145 244" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <g transform="translate(262, 226) rotate(-14)">
            <circle cx="0" cy="0" r="42" fill="#F58220" />
            <circle cx="0" cy="0" r="36" fill="#FFF7EB" />
            <circle cx="0" cy="0" r="32" fill="#FF902B" />
            <g stroke="#FFF7EB" strokeWidth="2.4" strokeLinecap="round">
              <line x1="0" y1="-32" x2="0" y2="32" />
              <line x1="-32" y1="0" x2="32" y2="0" />
              <line x1="-22" y1="-22" x2="22" y2="22" />
              <line x1="22" y1="-22" x2="-22" y2="22" />
            </g>
            <circle cx="0" cy="0" r="5" fill="#FFF7EB" />
          </g>
        </svg>
      )}

      {variant === 'chia-basil' && (
        <svg viewBox="0 0 360 300" fill="none" className="h-full w-auto" role="img" aria-label="Chia and Basil Spark 300 ml cold-pressed orange juice">
          <defs>
            <linearGradient id="chiaJuiceWhite" x1="130" y1="70" x2="230" y2="265" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD166" />
              <stop offset="50%" stopColor="#F58220" />
              <stop offset="100%" stopColor="#C84B00" />
            </linearGradient>
          </defs>
          <circle cx="180" cy="160" r="96" fill="#15803D" fillOpacity="0.07" />
          <path d="M126 134 C90 118, 68 90, 82 68 C106 72, 126 100, 126 134 Z" fill="#15803D" />
          <ellipse cx="180" cy="54" rx="58" ry="11" fill="#FFFFFF" stroke="#141413" strokeOpacity="0.45" strokeWidth="1.6" />
          <path d="M126 86 C146 94, 214 94, 234 86 L220 254 C218 264, 200 270, 180 270 C160 270, 142 264, 140 254 Z" fill="url(#chiaJuiceWhite)" />
          <ellipse cx="180" cy="86" rx="54" ry="9.5" fill="#FFD166" />
          <g>
            <circle cx="158" cy="134" r="7.5" fill="#FFF7EB" fillOpacity="0.52" />
            <ellipse cx="158" cy="134" rx="3.2" ry="2" transform="rotate(-20 158 134)" fill="#141413" />
            <circle cx="204" cy="158" r="8" fill="#FFF7EB" fillOpacity="0.52" />
            <ellipse cx="204" cy="158" rx="3.4" ry="2.1" transform="rotate(24 204 158)" fill="#141413" />
            <circle cx="168" cy="196" r="7.5" fill="#FFF7EB" fillOpacity="0.52" />
            <ellipse cx="168" cy="196" rx="3.2" ry="2" transform="rotate(14 168 196)" fill="#141413" />
            <circle cx="198" cy="226" r="8" fill="#FFF7EB" fillOpacity="0.52" />
            <ellipse cx="198" cy="226" rx="3.4" ry="2.1" transform="rotate(-28 198 226)" fill="#141413" />
            <ellipse cx="184" cy="122" rx="2.6" ry="1.7" transform="rotate(-15 184 122)" fill="#1C1917" />
            <ellipse cx="152" cy="170" rx="2.6" ry="1.7" transform="rotate(30 152 170)" fill="#1C1917" />
            <ellipse cx="212" cy="192" rx="2.6" ry="1.7" transform="rotate(-35 212 192)" fill="#1C1917" />
          </g>
          <path d="M122 54 L137 256 C139 268, 156 275, 180 275 C204 275, 221 268, 223 256 L238 54" fill="#FFFFFF" fillOpacity="0.16" stroke="#141413" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M135 72 L147 248" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      )}

      {variant === 'ginger-salt' && (
        <svg viewBox="0 0 360 300" fill="none" className="h-full w-auto" role="img" aria-label="Ginger Zest and Salt 300 ml cold-pressed orange juice">
          <defs>
            <linearGradient id="gingerJuiceWhite" x1="130" y1="70" x2="230" y2="265" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD166" />
              <stop offset="50%" stopColor="#F58220" />
              <stop offset="100%" stopColor="#B84200" />
            </linearGradient>
          </defs>
          <circle cx="180" cy="160" r="96" fill="#F58220" fillOpacity="0.08" />
          <path d="M224 58 C246 38, 272 46, 268 66 C264 86, 238 86, 248 104 C256 120, 280 116, 284 100" stroke="#F58220" strokeWidth="6.5" strokeLinecap="round" />
          <ellipse cx="180" cy="54" rx="58" ry="11" fill="#FFFFFF" stroke="#141413" strokeOpacity="0.45" strokeWidth="1.6" />
          <path d="M126 86 C146 94, 214 94, 234 86 L220 254 C218 264, 200 270, 180 270 C160 270, 142 264, 140 254 Z" fill="url(#gingerJuiceWhite)" />
          <ellipse cx="180" cy="86" rx="54" ry="9.5" fill="#FFD166" />
          <path d="M122 54 L137 256 C139 268, 156 275, 180 275 C204 275, 221 268, 223 256 L238 54" fill="#FFFFFF" fillOpacity="0.16" stroke="#141413" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M135 72 L147 248" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
          <g transform="translate(96, 236)">
            <ellipse cx="16" cy="-12" rx="22" ry="16" transform="rotate(20 16 -12)" fill="#D97706" />
            <ellipse cx="16" cy="-12" rx="18" ry="12.5" transform="rotate(20 16 -12)" fill="#FDE047" />
            <ellipse cx="-6" cy="8" rx="26" ry="18" transform="rotate(-16 -6 8)" fill="#B45309" />
            <ellipse cx="-6" cy="8" rx="22" ry="14.5" transform="rotate(-16 -6 8)" fill="#FEF08A" />
          </g>
          <g transform="translate(260, 238)">
            <polygon points="0,-13 11,-4 7,9 -7,9 -11,-4" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.4" />
            <polygon points="20,4 29,10 26,20 15,20 11,10" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="1.3" />
          </g>
        </svg>
      )}
    </div>
  );
}

interface MenuVariantCardProps {
  variant: MenuVariant;
  currentPrice: number;
  altPrice: number;
  altLabel: string;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

/**
 * Interactive menu card with Framer Motion pointer-tracked 3D tilt,
 * subtle specular light follow, and elevated shadow depth on hover.
 */
function MenuVariantCard({
  variant,
  currentPrice,
  altPrice,
  altLabel,
  isExpanded,
  onToggleExpand,
}: MenuVariantCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6.5, -6.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);
  const sheenBackground = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, rgba(245, 130, 32, 0.08), rgba(21, 128, 61, 0.03) 45%, transparent 72%)`;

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
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={{
          y: -7,
          scale: 1.012,
          boxShadow:
            '0 24px 48px -16px rgba(245, 130, 32, 0.16), 0 12px 24px -10px rgba(20, 20, 19, 0.09)',
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl bg-white/92 border border-[#E7E5E4] hover:border-[#F58220]/70 transition-colors p-5 sm:p-6 flex flex-col justify-between shadow-[0_2px_10px_rgba(20,20,19,0.03)] will-change-transform"
      >
        {/* Subtle pointer-following citrus sheen overlay */}
        {!prefersReducedMotion && (
          <motion.div
            style={{ background: sheenBackground }}
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-200"
            aria-hidden="true"
          />
        )}

        <div className="relative space-y-4">
          <div style={prefersReducedMotion ? undefined : { transform: 'translateZ(18px)' }}>
            <VariantIllustration variant={variant.id} />
          </div>

          <div className="space-y-2" style={prefersReducedMotion ? undefined : { transform: 'translateZ(12px)' }}>
            <div className="flex items-center justify-between text-xs text-[#57534E]">
              <span className="font-semibold text-[#F58220]">{variant.rankTag}</span>
              <span className="tabular-nums-mono">{variant.mixPercent}</span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#141413]">
                {variant.name}
              </h3>
              <span className="tabular-nums-mono text-xs text-[#78716C] shrink-0">
                {variant.volume}
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2 pt-1">
              <p className="tabular-nums-mono text-2xl font-bold text-[#141413]">
                {formatINR(currentPrice)}
              </p>
              <span className="tabular-nums-mono text-xs text-[#78716C]">
                {altLabel}: {formatINR(altPrice)}
              </span>
            </div>

            <p className="text-sm text-[#57534E] leading-relaxed">{variant.summary}</p>
          </div>

          {/* Clean unboxed inline highlights (zero-pill discipline) */}
          <div className="pt-3 border-t border-[#E7E5E4] flex items-center gap-2 text-xs text-[#57534E]">
            <span className="font-medium text-[#15803D]">{variant.highlights[0]}</span>
            <span aria-hidden="true">·</span>
            <span>{variant.highlights[1]}</span>
          </div>
        </div>

        {/* Expandable Fiber & Ingredient Notes */}
        <div className="relative mt-4 pt-3 border-t border-[#E7E5E4]">
          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            className="w-full flex items-center justify-between text-xs font-semibold text-[#141413] hover:text-[#F58220] transition-colors cursor-pointer py-1"
          >
            <span>{isExpanded ? 'Hide Nutrition Notes' : 'Nutrition & Fiber Notes'}</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" />
            )}
          </button>

          {isExpanded && (
            <div className="mt-2.5 pt-2.5 border-t border-[#E7E5E4] space-y-2 text-xs text-[#57534E]">
              <p className="leading-relaxed">
                <span className="font-semibold text-[#15803D]">Fiber balance: </span>
                {variant.fiberNote}
              </p>
              <ul className="space-y-1">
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

interface MenuSectionProps {
  terminal: TerminalKey;
  onTerminalChange: (key: TerminalKey) => void;
}

export function MenuSection({ terminal, onTerminalChange }: MenuSectionProps) {
  const [expandedId, setExpandedId] = useState<MenuVariant['id'] | null>(null);
  const term = TERMINAL_CONFIGS[terminal];

  return (
    <section
      id="menu"
      className="py-16 sm:py-24 bg-milky-mesh-alt border-t border-[#E7E5E4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Compact Header + Synced Domestic / International Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#57534E]">
              <span className="tabular-nums-mono text-[#F58220] font-semibold">02.</span>
              <span>Signature Menu Lineup</span>
              <span aria-hidden="true">·</span>
              <span>Crafted by People Who Care</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
              Three Focused Variants. Zero Added Sugar.
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2.5">
            <div
              className="inline-flex items-center p-1 rounded-lg bg-white/90 border border-[#E7E5E4]"
              role="group"
              aria-label="Select airport terminal pricing"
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
            <p className="text-xs text-[#57534E] max-w-md lg:text-right leading-relaxed">
              Because we genuinely care for your health, every hand-pressed cup restores fruit
              fiber through almonds, soaked chia &amp; basil seeds, or fresh ginger and mineral salt.
            </p>
          </div>
        </div>

        {/* 3 Interactive 3D-Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {MENU_VARIANTS.map((variant) => (
            <MenuVariantCard
              key={variant.id}
              variant={variant}
              currentPrice={term.prices[variant.priceIndex]}
              altPrice={term.altPrices[variant.priceIndex]}
              altLabel={term.altLabel}
              isExpanded={expandedId === variant.id}
              onToggleExpand={() =>
                setExpandedId(expandedId === variant.id ? null : variant.id)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
