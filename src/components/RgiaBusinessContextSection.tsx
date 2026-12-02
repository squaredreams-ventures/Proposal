import React, { useState } from 'react';
import {
  Building2,
  Clock,
  Cog,
  Droplets,
  Eye,
  Flame,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Snowflake,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { formatINR } from '../data/citraahaData';
import HEALTH_FIRST_IMG from '../assets/images/rgia_health_first_wellness_1796183898027.jpg';
import VALENCIA_FOCUS_IMG from '../assets/images/rgia_valencia_single_focus_1796183898510.jpg';

const AVG_SELLING_PRICE_EX_GST = 400;
const BASE_MINIMUM_RENT = 200000;
const MIN_DAILY_CUPS = 50;
const MAX_DAILY_CUPS = 150;
const MAX_MONTHLY_REVENUE = MAX_DAILY_CUPS * 30 * AVG_SELLING_PRICE_EX_GST; // ₹18,00,000

const CUP_PRESETS = [
  { cups: 50, label: '50/day · Break-Even' },
  { cups: 100, label: '100/day · Base Target' },
  { cups: 150, label: '150/day · Peak Bank' },
];

interface HealthBenefitSlice {
  id: string;
  label: string;
  shortLabel: string;
  percent: number;
  color: string;
  detail: string;
}

const HEALTH_BENEFIT_SLICES: HealthBenefitSlice[] = [
  {
    id: 'immunity',
    label: 'Vitamin C & Immune Defense',
    shortLabel: 'Immunity',
    percent: 35,
    color: '#F58220',
    detail: 'Natural bioavailable Vitamin C & citrus flavonoids supporting long-haul immunity.',
  },
  {
    id: 'hydration',
    label: 'Natural Hydration & Electrolytes',
    shortLabel: 'Hydration',
    percent: 30,
    color: '#15803D',
    detail: 'Potassium-rich cellular hydration that counters dry pressurized cabin air.',
  },
  {
    id: 'energy',
    label: 'Clean Unrefined Energy',
    shortLabel: 'Clean Energy',
    percent: 20,
    color: '#FB923C',
    detail: '100% pure fruit energy—zero added sugar, zero water dilution, no caffeine crash.',
  },
  {
    id: 'digestion',
    label: 'Fiber & Digestive Comfort',
    shortLabel: 'Fiber & Gut',
    percent: 15,
    color: '#B08D57',
    detail: 'Enhanced by fresh ginger and hydrated chia or basil seeds for steady flight satiety.',
  },
];

const WHY_VALENCIA_POINTS = [
  {
    icon: Eye,
    title: 'Less Confusion, Instant Impulse Pull',
    detail:
      'Vibrant imported Valencia oranges are universally recognized by global travelers—eliminating counter hesitation and converting hurried gate footfall effortlessly.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Cross-Fruit Mess & Spotless Hygiene',
    detail:
      'Running one dedicated fruit eliminates mid-shift blade changeovers, pulp carryover, and bitter peel contamination inside a compact 100 sq. ft. footprint.',
  },
  {
    icon: Zap,
    title: 'Ultra-Fast Delivery & Higher Satisfaction',
    detail:
      'A single streamlined extraction line delivers consistent sweet-tart cups in 25–30 seconds—keeping queues short and passengers delighted before boarding.',
  },
];

const DAY_ONE_VARIANTS = [
  {
    number: '01',
    name: 'Pure Valencia',
    icon: Droplets,
    benefit: 'Pure Vitamin C · Natural Hydration · Clean Energy',
    description:
      '100% freshly squeezed imported Valencia orange—zero added sugar, zero water, and zero concentrates.',
  },
  {
    number: '02',
    name: 'Ginger Zest',
    icon: Flame,
    benefit: 'Natural Immunity · Transit Digestion',
    description:
      'Freshly squeezed Valencia orange infused with pure cold-pressed ginger juice for pre-flight wellness.',
  },
  {
    number: '03',
    name: 'Fiber-Rich Seed Infusion',
    icon: Leaf,
    benefit: 'Dietary Fiber · Long-Haul Satiety',
    description:
      'Freshly squeezed Valencia orange enriched with hydrated chia or basil seeds for sustained energy in flight.',
  },
];

const CAPITAL_PILLARS = [
  {
    icon: Building2,
    title: 'Turnkey Kiosk Build-Out',
    detail: 'Full ~100 sq. ft. (10 sq. m.) oak, brushed brass & curved glass concourse architecture.',
  },
  {
    icon: Snowflake,
    title: 'Commercial Cold Storage',
    detail: 'Enclosed chilled holding engineered for unbroken 24/7 international flight-bank supply.',
  },
  {
    icon: Cog,
    title: 'High-Throughput Extraction',
    detail: 'Commercial-grade automated citrus pressing for clean, zero-mess 25–30 second pours.',
  },
  {
    icon: ShieldCheck,
    title: 'Airside Launch Readiness',
    detail: 'End-to-end terminal compliance, hygiene standards & opening-day commissioning.',
  },
];

function CapitalCommitmentVisualIcon() {
  return (
    <svg
      viewBox="0 0 88 88"
      className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Soft warm sunlit plinth */}
      <rect
        x="4"
        y="4"
        width="80"
        height="80"
        rx="20"
        fill="#FFFFFF"
        stroke="#E7E5E4"
        strokeWidth="1.5"
      />
      {/* Subtle citrus halo canopy arc */}
      <path
        d="M22 30 C28 19, 60 19, 66 30"
        stroke="#F58220"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M27 33 C32 25, 56 25, 61 33"
        stroke="#FED7AA"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Architectural kiosk glass body & oak counter */}
      <rect
        x="24"
        y="35"
        width="40"
        height="22"
        rx="4"
        fill="#FFF8F1"
        stroke="#B08D57"
        strokeWidth="1.75"
      />
      <line x1="37" y1="35" x2="37" y2="57" stroke="#E7E5E4" strokeWidth="1.5" />
      <line x1="51" y1="35" x2="51" y2="57" stroke="#E7E5E4" strokeWidth="1.5" />
      {/* Base counter deck */}
      <rect
        x="20"
        y="57"
        width="48"
        height="11"
        rx="3.5"
        fill="#141413"
      />
      <line x1="26" y1="62.5" x2="48" y2="62.5" stroke="#B08D57" strokeWidth="2" strokeLinecap="round" />
      {/* Verified Capital Commitment Emblem Badge */}
      <circle cx="64" cy="61" r="11" fill="#15803D" stroke="#FFFFFF" strokeWidth="2.5" />
      <path
        d="M60.2 57.5 H67.8 M60.2 60.4 H67.4 M61.2 57.5 C64.2 57.5 65.2 59.1 65.2 60.4 C65.2 62 63.8 63 61.2 63 L65.8 66.5"
        stroke="#FFFFFF"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HealthBenefitsThinDonut() {
  const [activeSliceId, setActiveSliceId] = useState<string | null>(null);
  const radius = 82;
  const circumference = 2 * Math.PI * radius;
  const gapPx = 6;

  let cumulativePercent = 0;
  const segments = HEALTH_BENEFIT_SLICES.map((slice) => {
    const startPercent = cumulativePercent;
    cumulativePercent += slice.percent;
    const rawLength = (slice.percent / 100) * circumference;
    const segmentLength = Math.max(4, rawLength - gapPx);
    const dashOffset = -(startPercent / 100) * circumference;
    return {
      ...slice,
      segmentLength,
      dashOffset,
    };
  });

  const activeSlice = HEALTH_BENEFIT_SLICES.find((s) => s.id === activeSliceId) ?? null;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-7">
      {/* Sleek Thin-Stroke SVG Donut */}
      <div className="relative w-[176px] h-[176px] shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full -rotate-90"
          role="img"
          aria-label="Traveler health benefits breakdown donut chart: 35% Vitamin C and Immunity, 30% Natural Hydration, 20% Clean Unrefined Energy, 15% Fiber and Digestive Comfort"
        >
          {/* Quiet Track Ring */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#EFECE7"
            strokeWidth="7"
          />

          {/* Interactive Thin Benefit Segments */}
          {segments.map((seg) => {
            const isHighlighted = activeSliceId === seg.id;
            const isDimmed = activeSliceId !== null && !isHighlighted;
            return (
              <circle
                key={seg.id}
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHighlighted ? 9.5 : 7}
                strokeLinecap="round"
                strokeDasharray={`${seg.segmentLength} ${circumference}`}
                strokeDashoffset={seg.dashOffset}
                onMouseEnter={() => setActiveSliceId(seg.id)}
                onMouseLeave={() => setActiveSliceId(null)}
                onClick={() => setActiveSliceId((prev) => (prev === seg.id ? null : seg.id))}
                className="cursor-pointer transition-all duration-200"
                style={{ opacity: isDimmed ? 0.35 : 1 }}
              />
            );
          })}
        </svg>

        {/* Center Readout */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-5">
          {activeSlice ? (
            <>
              <span
                className="tabular-nums-mono text-2xl font-bold leading-none"
                style={{ color: activeSlice.color }}
              >
                {activeSlice.percent}%
              </span>
              <span className="text-[11px] font-semibold text-[#141413] mt-1 leading-tight">
                {activeSlice.shortLabel}
              </span>
            </>
          ) : (
            <>
              <span className="tabular-nums-mono text-2xl font-bold text-[#141413] leading-none">
                100%
              </span>
              <span className="text-[11px] font-semibold text-[#15803D] mt-1 leading-tight">
                Pure Citrus
              </span>
              <span className="text-[10px] text-[#78716C] mt-0.5">0g Added Sugar</span>
            </>
          )}
        </div>
      </div>

      {/* Scannable Interactive Benefit Legend */}
      <div className="flex-1 w-full space-y-2.5">
        {HEALTH_BENEFIT_SLICES.map((slice) => {
          const isHighlighted = activeSliceId === slice.id;
          return (
            <button
              key={slice.id}
              type="button"
              onMouseEnter={() => setActiveSliceId(slice.id)}
              onMouseLeave={() => setActiveSliceId(null)}
              onClick={() => setActiveSliceId((prev) => (prev === slice.id ? null : slice.id))}
              className={`w-full text-left rounded-xl px-3 py-2 border transition-colors cursor-pointer ${
                isHighlighted
                  ? 'bg-[#FAF8F5] border-[#D6D3D1]'
                  : 'bg-transparent border-transparent hover:bg-[#FAF8F5]/70'
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: slice.color }}
                  />
                  <span className="text-xs sm:text-sm font-semibold text-[#141413] truncate">
                    {slice.label}
                  </span>
                </div>
                <span className="tabular-nums-mono text-xs font-bold text-[#141413] shrink-0">
                  {slice.percent}%
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#57534E] leading-snug mt-0.5 pl-4.5">
                {slice.detail}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function RgiaBusinessContextSection() {
  const [dailyCups, setDailyCups] = useState<number>(100);
  const [baseRentInput, setBaseRentInput] = useState<string>(String(BASE_MINIMUM_RENT));
  const [revShareInput, setRevShareInput] = useState<string>('');
  const [healthImgError, setHealthImgError] = useState(false);
  const [valenciaImgError, setValenciaImgError] = useState(false);

  const monthlyCups = dailyCups * 30;
  const projectedMonthlyRevenue = monthlyCups * AVG_SELLING_PRICE_EX_GST;
  const captureLow = ((dailyCups / 8500) * 100).toFixed(1);
  const captureHigh = ((dailyCups / 7500) * 100).toFixed(1);

  const parsedBaseRent = Number(baseRentInput.replace(/,/g, '').trim());
  const baseRent =
    baseRentInput.trim() === '' || Number.isNaN(parsedBaseRent)
      ? 0
      : Math.max(0, parsedBaseRent);

  const parsedRevShare = Number(revShareInput.trim());
  const hasRevShare =
    revShareInput.trim() !== '' && !Number.isNaN(parsedRevShare) && parsedRevShare > 0;
  const revSharePct = hasRevShare ? Math.min(100, Math.max(0, parsedRevShare)) : null;

  const revShareMonthlyPayout =
    revSharePct !== null ? projectedMonthlyRevenue * (revSharePct / 100) : null;
  const effectiveMonthlyPayout =
    revShareMonthlyPayout !== null ? Math.max(baseRent, revShareMonthlyPayout) : baseRent;
  const isRevShareTriggered =
    revShareMonthlyPayout !== null && revShareMonthlyPayout > baseRent;
  const revShareUpside =
    isRevShareTriggered && revShareMonthlyPayout !== null
      ? revShareMonthlyPayout - baseRent
      : 0;
  const crossoverDailyCups =
    revSharePct !== null && revSharePct > 0 && baseRent > 0
      ? Math.ceil(baseRent / (30 * AVG_SELLING_PRICE_EX_GST * (revSharePct / 100)))
      : null;

  const revenueToPayoutRatio =
    effectiveMonthlyPayout > 0 ? projectedMonthlyRevenue / effectiveMonthlyPayout : null;

  const chartMaxScale = Math.max(
    MAX_MONTHLY_REVENUE,
    projectedMonthlyRevenue,
    effectiveMonthlyPayout
  );
  const revenueBarPercent = Math.min(100, (projectedMonthlyRevenue / chartMaxScale) * 100);
  const payoutBarPercent = Math.min(100, (effectiveMonthlyPayout / chartMaxScale) * 100);
  const sliderFillPercent =
    ((dailyCups - MIN_DAILY_CUPS) / (MAX_DAILY_CUPS - MIN_DAILY_CUPS)) * 100;

  const handleBaseRentChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '');
    setBaseRentInput(cleaned);
  };

  const handleRevShareChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    const normalized = parts.length > 2 ? `${parts[0]}.${parts.slice(1).join('')}` : cleaned;
    if (normalized === '') {
      setRevShareInput('');
      return;
    }
    const num = Number(normalized);
    if (!Number.isNaN(num) && num <= 100) {
      setRevShareInput(normalized);
    }
  };

  return (
    <section
      id="pres-rgia-context"
      className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-[#E7E5E4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
        >
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#F58220]">
              <span>GMR Airports Commercial Proposal</span>
              <span aria-hidden="true" className="text-[#D6D3D1]">
                ·
              </span>
              <span className="text-[#57534E]">
                RGIA International Departures · ~100 sq. ft. / 10 sq. m. Kiosk
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#141413] leading-[1.1] text-balance">
              RGIA — International Departures Business Context
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#57534E] max-w-md lg:text-right leading-relaxed">
            An established, wellness-driven retail proposition engineered for high-velocity
            international concourses, backed by ₹28,00,000 in turnkey capital readiness.
          </p>
        </motion.div>

        {/* ================================================================= */}
        {/* 01. COMMERCIAL VIABILITY & CAPITAL COMMITMENT                     */}
        {/* ================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#E7E5E4] pb-3">
            <div className="flex items-center gap-2.5">
              <span className="tabular-nums-mono text-xs font-semibold text-[#F58220]">01.</span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#141413]">
                Commercial Viability &amp; Capital Commitment
              </h3>
            </div>
            <span className="hidden sm:inline text-xs text-[#78716C]">
              Interactive Volume Projection · 50–150 Cups / Day
            </span>
          </div>

          {/* 4 Executive KPI Cards (dynamically synced to daily cups slider) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#78716C]">Footfall &amp; Capture</p>
                <p className="tabular-nums-mono text-2xl sm:text-[28px] font-bold tracking-tight leading-none text-[#141413]">
                  ~{dailyCups} cups/day
                </p>
                <p className="text-xs font-semibold text-[#141413] pt-0.5 tabular-nums-mono">
                  {monthlyCups.toLocaleString('en-IN')} cups/mo · {captureLow}%–{captureHigh}%
                  capture
                </p>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed border-t border-[#E7E5E4] pt-3">
                Targeting 7,500–8,500 daily international departing flyers (~85,000 total RGIA
                traffic).
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#78716C]">Projected Monthly Gross Sales</p>
                <p className="tabular-nums-mono text-2xl sm:text-[28px] font-bold tracking-tight leading-none text-[#F58220]">
                  {formatINR(projectedMonthlyRevenue)}
                </p>
                <p className="text-xs font-semibold text-[#141413] pt-0.5">
                  ₹400 avg. selling price (ex-GST) · 300 ml cup
                </p>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed border-t border-[#E7E5E4] pt-3">
                High-impulse international concourse velocity with strong upside potential for GMR.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#78716C]">Base Minimum Rent Benchmark</p>
                <p className="tabular-nums-mono text-2xl sm:text-[28px] font-bold tracking-tight leading-none text-[#15803D]">
                  {formatINR(baseRent)}/mo
                </p>
                <p className="text-xs font-semibold text-[#141413] pt-0.5">
                  ~100 sq. ft. (10 sq. m.) footprint
                </p>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed border-t border-[#E7E5E4] pt-3">
                Backed by a comfortable operational break-even cushion of ~50–60 cups/day.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#78716C]">Total Capital Commitment</p>
                <p className="tabular-nums-mono text-2xl sm:text-[28px] font-bold tracking-tight leading-none text-[#141413]">
                  ₹28,00,000
                </p>
                <p className="text-xs font-semibold text-[#141413] pt-0.5">
                  Full turnkey kiosk &amp; launch readiness
                </p>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed border-t border-[#E7E5E4] pt-3">
                Covers full kiosk build-out, commercial cold storage, and high-throughput extraction
                machinery.
              </p>
            </div>
          </div>

          {/* Interactive Revenue vs. Base-Occupancy Comparison Visual + Capital Scope */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left (7 cols): Interactive Slider + Revenue vs. Base Minimum Rent */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E7E5E4] p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#15803D]">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Occupancy Strength &amp; Top-Line Trajectory</span>
                  </div>
                  <h4 className="font-display text-lg sm:text-xl font-bold text-[#141413]">
                    Projected Monthly Revenue vs. Base Minimum Rent
                  </h4>
                </div>
                <div className="text-left">
                  <p className="tabular-nums-mono text-xl sm:text-2xl font-bold text-[#15803D]">
                    {revenueToPayoutRatio !== null ? `${revenueToPayoutRatio.toFixed(1)}×` : '—'}
                  </p>
                  <p className="text-[11px] text-[#78716C]">
                    {isRevShareTriggered ? 'Revenue-to-payout ratio' : 'Revenue-to-base-rent ratio'}
                  </p>
                </div>
              </div>

              {/* Interactive Daily Cups Slider (50 to 150, Default 100) */}
              <div className="rounded-xl bg-[#FAF8F5] border border-[#E7E5E4] p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="rgia-cups-slider"
                    className="text-xs sm:text-sm font-semibold text-[#141413]"
                  >
                    Simulate Daily Cup Volume
                  </label>
                  <div className="flex items-baseline gap-2">
                    <span className="tabular-nums-mono text-lg sm:text-xl font-bold text-[#F58220]">
                      {dailyCups} cups / day
                    </span>
                    <span className="tabular-nums-mono text-xs text-[#78716C]">
                      ({monthlyCups.toLocaleString('en-IN')} / mo)
                    </span>
                  </div>
                </div>

                {/* Tactile Range Input */}
                <div className="relative py-1.5">
                  <div className="relative h-2 w-full rounded-full bg-[#E7E5E4] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#F58220] to-[#FB923C] transition-[width] duration-150"
                      style={{ width: `${sliderFillPercent}%` }}
                    />
                  </div>
                  <input
                    id="rgia-cups-slider"
                    type="range"
                    min={MIN_DAILY_CUPS}
                    max={MAX_DAILY_CUPS}
                    step={1}
                    value={dailyCups}
                    onChange={(e) => setDailyCups(Number(e.target.value))}
                    aria-label="Daily cup volume from 50 to 150 cups per day"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {/* Visual Thumb Indicator synced to sliderFillPercent */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-[3px] border-[#F58220] shadow-[0_2px_8px_rgba(245,130,32,0.35)] transition-[left] duration-150"
                    style={{ left: `${sliderFillPercent}%` }}
                  />
                </div>

                {/* Preset Quick-Jump Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  {CUP_PRESETS.map((preset) => {
                    const isSelected = dailyCups === preset.cups;
                    return (
                      <button
                        key={preset.cups}
                        type="button"
                        onClick={() => setDailyCups(preset.cups)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#F58220] text-white'
                            : 'bg-white border border-[#E7E5E4] text-[#57534E] hover:border-[#F58220] hover:text-[#141413]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {/* Editable Base Minimum Rent & Blank Revenue Share % Inputs (Whichever Is Higher) */}
                <div className="pt-4 border-t border-[#E7E5E4] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="rgia-base-rent-input"
                        className="text-xs font-semibold text-[#141413]"
                      >
                        Base Minimum Rent (₹ / mo)
                      </label>
                      {baseRent !== BASE_MINIMUM_RENT && (
                        <button
                          type="button"
                          onClick={() => setBaseRentInput(String(BASE_MINIMUM_RENT))}
                          className="text-[11px] font-medium text-[#78716C] hover:text-[#F58220] transition-colors cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 text-xs font-semibold text-[#78716C]"
                      >
                        ₹
                      </span>
                      <input
                        id="rgia-base-rent-input"
                        type="text"
                        inputMode="numeric"
                        value={baseRentInput}
                        onChange={(e) => handleBaseRentChange(e.target.value)}
                        placeholder="200000"
                        className="w-full rounded-lg border border-[#E7E5E4] bg-white pl-7 pr-3 py-2 tabular-nums-mono text-sm font-semibold text-[#141413] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#F58220] focus:border-[#F58220]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="rgia-rev-share-input"
                        className="text-xs font-semibold text-[#141413]"
                      >
                        Revenue Share % (Whichever Is Higher)
                      </label>
                      {revShareInput !== '' && (
                        <button
                          type="button"
                          onClick={() => setRevShareInput('')}
                          className="text-[11px] font-medium text-[#78716C] hover:text-[#F58220] transition-colors cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <div className="relative flex items-center">
                      <input
                        id="rgia-rev-share-input"
                        type="text"
                        inputMode="decimal"
                        value={revShareInput}
                        onChange={(e) => handleRevShareChange(e.target.value)}
                        placeholder="Enter %"
                        className="w-full rounded-lg border border-[#E7E5E4] bg-white pl-3 pr-8 py-2 tabular-nums-mono text-sm font-semibold text-[#141413] placeholder:text-[#A8A29E] focus:outline-none focus:ring-2 focus:ring-[#F58220] focus:border-[#F58220]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 text-xs font-semibold text-[#78716C]"
                      >
                        %
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Proportional Comparison Bars (live synced to cups, base rent & revenue share %) */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-semibold text-[#141413]">
                      Projected Monthly Gross Sales
                      <span className="font-normal text-[#78716C] ml-1.5 tabular-nums-mono">
                        ({monthlyCups.toLocaleString('en-IN')} cups · ₹400 ex-GST)
                      </span>
                    </span>
                    <span className="tabular-nums-mono font-bold text-[#F58220] text-sm sm:text-base">
                      {formatINR(projectedMonthlyRevenue)} / mo
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-[#F3EFEA] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#F58220] to-[#FB923C] transition-[width] duration-200 ease-out"
                      style={{ width: `${revenueBarPercent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-semibold text-[#141413]">
                      {revSharePct !== null
                        ? 'Monthly Airport Payout'
                        : 'Base Minimum Rent Benchmark'}
                      {revSharePct === null ? (
                        <span className="font-normal text-[#78716C] ml-1.5">
                          (~100 sq. ft. / 10 sq. m.)
                        </span>
                      ) : isRevShareTriggered ? (
                        <span className="ml-2 text-xs font-semibold text-[#15803D]">
                          · Revenue Share Triggered ({revSharePct}%)
                        </span>
                      ) : (
                        <span className="ml-2 text-xs font-semibold text-[#57534E]">
                          · Base Minimum Rent Triggered
                        </span>
                      )}
                    </span>
                    <span
                      className={`tabular-nums-mono font-bold text-sm sm:text-base transition-colors ${
                        isRevShareTriggered ? 'text-[#15803D]' : 'text-[#141413]'
                      }`}
                    >
                      {formatINR(effectiveMonthlyPayout)} / mo
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-[#F3EFEA] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-[width,background-color] duration-200 ease-out ${
                        isRevShareTriggered ? 'bg-[#15803D]' : 'bg-[#141413]'
                      }`}
                      style={{ width: `${payoutBarPercent}%` }}
                    />
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#57534E] leading-relaxed">
                    {revSharePct === null ? (
                      'Enter any revenue share % above to calculate whichever-is-higher monthly payout as daily cups change.'
                    ) : isRevShareTriggered && revShareMonthlyPayout !== null ? (
                      <>
                        <span className="font-semibold text-[#15803D]">
                          +{formatINR(revShareUpside)} / mo upside
                        </span>{' '}
                        above base minimum rent ({formatINR(baseRent)}) at {revSharePct}% of{' '}
                        {formatINR(projectedMonthlyRevenue)} monthly sales.
                      </>
                    ) : (
                      <>
                        Base minimum rent ({formatINR(baseRent)}) is higher than {revSharePct}%
                        revenue share ({formatINR(revShareMonthlyPayout ?? 0)})
                        {crossoverDailyCups !== null
                          ? ` · Revenue share triggers above ${crossoverDailyCups} cups/day.`
                          : '.'}
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Commercial Alignment & Break-Even Cushion Context */}
              <div className="pt-4 border-t border-[#E7E5E4] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#57534E] leading-relaxed">
                <p>
                  <span className="font-semibold text-[#141413]">Commercial Alignment:</span>{' '}
                  Benchmarked against {formatINR(baseRent)}/month base minimum rent (or applicable
                  revenue-share terms as finalized in the commercial agreement), generating strong
                  upside revenue potential for GMR.
                </p>
                <p>
                  <span className="font-semibold text-[#141413]">Resilient Margin Cushion:</span>{' '}
                  Operating break-even sits comfortably at ~50–60 cups/day—maintaining strong
                  coverage across conservative, base, and peak flight-bank waves.
                </p>
              </div>
            </div>

            {/* Right (5 cols): Turnkey ₹28,00,000 Capital Commitment */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-6 sm:p-7 flex flex-col gap-6">
              {/* Top Header with Architectural Capital Commitment Visual Icon */}
              <div className="flex items-start gap-4">
                <CapitalCommitmentVisualIcon />
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F58220]">
                    <span>Committed Turnkey Deployment</span>
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#141413] leading-tight">
                    <span className="tabular-nums-mono">₹28,00,000</span>
                    <span className="block text-sm sm:text-base font-semibold text-[#57534E] mt-0.5">
                      Capital Commitment
                    </span>
                  </h4>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed border-b border-[#E7E5E4] pb-5">
                Fully capitalized to deliver an architectural, airport-grade kiosk engineered for
                sustained international peak-wave throughput from opening day.
              </p>

              {/* Structured Icon-Led Capital Scope Rows */}
              <ul className="space-y-3.5">
                {CAPITAL_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-lg bg-white border border-[#E7E5E4] text-[#F58220] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-[#141413] leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[11px] sm:text-xs text-[#57534E] leading-relaxed mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Balanced Bottom Baseline Footer */}
              <div className="mt-auto pt-4 border-t border-[#E7E5E4] grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[#78716C]">Target Footprint</span>
                  <span className="tabular-nums-mono font-semibold text-[#141413] mt-0.5 block">
                    ~100 sq. ft. · 10 sq. m.
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[#78716C]">Deployment Scope</span>
                  <span className="font-semibold text-[#15803D] mt-0.5 block">
                    100% Turnkey Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 02. HEALTH-FIRST PRODUCT STRATEGY — VISUAL + THIN DONUT CHART     */}
        {/* ================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#E7E5E4] pb-3">
            <div className="flex items-center gap-2.5">
              <span className="tabular-nums-mono text-xs font-semibold text-[#F58220]">02.</span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#141413]">
                Health-First Product Strategy — 100% Pure Imported Valencia Orange
              </h3>
            </div>
            <span className="hidden md:inline text-xs text-[#78716C]">
              Wellness-First Nutrition · Zero Added Sugar
            </span>
          </div>

          {/* Health-First Visual Left + Thin Donut Health Benefits Right */}
          <div className="rounded-2xl bg-white border border-[#E7E5E4] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left (5 cols): Sunlit Healthy-Feel Editorial Image */}
            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-[#FAF4EC]">
              {!healthImgError ? (
                <img
                  src={HEALTH_FIRST_IMG}
                  alt="Fresh cold-pressed Valencia orange juice on warm pale travertine stone surrounded by halved Valencia oranges, fresh ginger root, hydrated chia and basil seeds, and mint leaves in morning sunlight"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setHealthImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <HeartPulse className="w-8 h-8 text-[#15803D] mb-2" />
                  <p className="font-display text-base font-bold text-[#141413]">
                    100% Pure Cold-Pressed Nutrition
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/30 to-transparent p-5">
                <p className="text-xs font-semibold text-white/90">Health-First Promise</p>
                <p className="font-display text-sm sm:text-base font-bold text-white leading-snug mt-0.5">
                  Zero added sugar. Zero water. Pure pre-flight hydration.
                </p>
              </div>
            </div>

            {/* Right (7 cols): Health Narrative + Interactive Thin Donut Chart */}
            <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#E7E5E4]">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#15803D]">
                  <HeartPulse className="w-4 h-4" />
                  <span>Genuine Care for Traveler Health</span>
                </div>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#141413] leading-snug">
                  Nutrition engineered to keep international flyers hydrated, energized, and
                  immune-ready.
                </h4>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Every 300 ml cup delivers clean, freshly squeezed vitality—free from syrups,
                  preservatives, or heavy dairy before long-haul flights. Hover or tap any wellness
                  ring segment to explore its role in cabin comfort.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E7E5E4]">
                <HealthBenefitsThinDonut />
              </div>
            </div>
          </div>

          {/* Convincing "Why Start With Only Valencia Orange?" Visual Split */}
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left (5 cols): Airport Glass Citrus Showcase Photography */}
            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] bg-[#F4EFE7]">
              {!valenciaImgError ? (
                <img
                  src={VALENCIA_FOCUS_IMG}
                  alt="Minimalist glass and brushed brass airport kiosk citrus hopper filled with uniform bright imported Valencia oranges in a sunlit international terminal"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setValenciaImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Droplets className="w-8 h-8 text-[#F58220] mb-2" />
                  <p className="font-display text-base font-bold text-[#141413]">
                    Single-Fruit Valencia Focus
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/30 to-transparent p-5">
                <p className="text-xs font-semibold text-[#FED7AA]">Focused Launch Discipline</p>
                <p className="font-display text-sm sm:text-base font-bold text-white leading-snug mt-0.5">
                  One iconic fruit at Day One. Zero queue delay.
                </p>
              </div>
            </div>

            {/* Right (7 cols): Persuasive Single-Fruit Rationale + 3-Month Feedback-Led Expansion */}
            <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-[#E7E5E4]">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#F58220]">
                  Why Start With Only Valencia Orange?
                </p>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#141413] leading-snug">
                  Less confusion, less mess, and faster pours—before expanding on live guest
                  feedback.
                </h4>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  Launching exclusively with imported Valencia oranges lets our team perfect speed,
                  hygiene, and taste consistency on Day One—without slowing down international
                  departure queues.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {WHY_VALENCIA_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="rounded-xl bg-white border border-[#E7E5E4] p-4 space-y-2"
                    >
                      <Icon className="w-4 h-4 text-[#F58220]" />
                      <p className="font-display text-xs sm:text-sm font-bold text-[#141413] leading-snug">
                        {point.title}
                      </p>
                      <p className="text-[11px] sm:text-xs text-[#57534E] leading-relaxed">
                        {point.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Deliberate 3-Month Expansion Commitment */}
              <div className="rounded-xl bg-white border border-[#FED7AA] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#D96B0C]">
                    Thoughtful Expansion After Month 3 · Driven by Live Passenger Feedback
                  </p>
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    We plan to extend our fresh lineup to{' '}
                    <span className="font-semibold text-[#141413]">Mosambi (Sweet Lime)</span> and{' '}
                    <span className="font-semibold text-[#141413]">Pomegranate</span> after our
                    first 3 months of RGIA operation—scaling variety strictly in response to real
                    passenger preferences once peak-bank speed is proven.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Three Signature Variants from Day One */}
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E5E4] p-6 sm:p-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h4 className="font-display text-lg font-bold text-[#141413]">
                Three Signature Valencia Variants from Day One
              </h4>
              <p className="text-xs text-[#57534E]">
                Single core extraction workflow · Fast, hygienic, scalable across terminals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {DAY_ONE_VARIANTS.map((variant) => {
                const Icon = variant.icon;
                return (
                  <div
                    key={variant.name}
                    className="rounded-xl bg-white border border-[#E7E5E4] p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="tabular-nums-mono text-xs font-semibold text-[#F58220]">
                          {variant.number}
                        </span>
                        <Icon className="w-4 h-4 text-[#F58220]" />
                      </div>
                      <h5 className="font-display text-base sm:text-lg font-bold text-[#141413]">
                        {variant.name}
                      </h5>
                      <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                        {variant.description}
                      </p>
                    </div>
                    <p className="text-[11px] font-semibold text-[#15803D] pt-2.5 border-t border-[#E7E5E4]">
                      {variant.benefit}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed pt-1 border-t border-[#E7E5E4]">
              <span className="font-semibold text-[#141413]">
                Operational Speed &amp; Scalability:
              </span>{' '}
              All three variants run off one streamlined Valencia extraction line inside our compact
              100 sq. ft. footprint—keeping service fast, spotless, and straightforward to replicate
              across terminals.
            </p>
          </div>
        </div>

        {/* ================================================================= */}
        {/* 03. OPERATIONAL READINESS & PILOT VALIDATION                      */}
        {/* ================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#E7E5E4] pb-3">
            <div className="flex items-center gap-2.5">
              <span className="tabular-nums-mono text-xs font-semibold text-[#F58220]">03.</span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#141413]">
                Operational Readiness &amp; Pilot Validation
              </h3>
            </div>
            <span className="hidden sm:inline text-xs text-[#78716C]">
              Ready for Controlled RGIA Premises Trial
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <div className="rounded-2xl bg-white border border-[#E7E5E4] p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#FFF4EA] border border-[#FED7AA] text-[#F58220] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <h4 className="font-display text-base sm:text-lg font-bold text-[#141413]">
                  24/7 Flight-Bank Staffing &amp; Hygiene
                </h4>
              </div>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Dedicated shift rosters calibrated to RGIA’s international departure waves—including
                late-night and early-morning long-haul peaks—paired with enclosed commercial cold
                storage and zero-mess automated extraction.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E7E5E4] p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#ECFDF3] border border-[#BBF7D0] text-[#15803D] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <h4 className="font-display text-base sm:text-lg font-bold text-[#141413]">
                  Live Validation Readiness
                </h4>
              </div>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Fully prepared to conduct a controlled live pilot or trial on RGIA premises under
                GMR’s operational guidelines—allowing airport teams to verify real-time cup
                velocity, queue speed, and passenger uptake firsthand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
