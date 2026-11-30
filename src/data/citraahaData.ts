export type TerminalKey = 'domestic' | 'international';

export interface TerminalConfig {
  key: TerminalKey;
  label: string;
  altLabel: string;
  prices: [number, number, number];
  altPrices: [number, number, number];
  avgPrice: number;
}

export const TERMINAL_CONFIGS: Record<TerminalKey, TerminalConfig> = {
  domestic: {
    key: 'domestic',
    label: 'Domestic',
    altLabel: 'International',
    prices: [324, 369, 396],
    altPrices: [424, 469, 496],
    avgPrice: 348.975, // 55% @ ₹324 + 27.5% @ ₹369 + 17.5% @ ₹396
  },
  international: {
    key: 'international',
    label: 'International',
    altLabel: 'Domestic',
    prices: [424, 469, 496],
    altPrices: [324, 369, 396],
    avgPrice: 448.975, // +₹100 across all 3 variants
  },
};

export const FINANCIAL_CONSTANTS = {
  weightedVarCost: 113.1, // 55% @ ₹105 + 27.5% @ ₹123 + 17.5% @ ₹123
  monthlyFixed: 273000,
  dailyFixed: 273000 / 30,
  capex: 1500000,
  fixedBreakdown: [
    { label: 'Airport Rent (80 sq ft @ ₹2,600)', amount: 208000 },
    { label: 'Staff Payroll (2 × ₹25,000)', amount: 50000 },
    { label: 'Utilities & Maintenance', amount: 15000 },
  ],
  scenarios: [
    { name: 'Conservative', cups: 60, highlight: false },
    { name: 'Base', cups: 90, highlight: true },
    { name: 'Target', cups: 108, highlight: false },
    { name: 'Peak', cups: 150, highlight: false },
  ],
};

export function formatINR(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}₹${Math.abs(rounded).toLocaleString('en-IN')}`;
}

export interface BrandPillar {
  number: string;
  title: string;
  summary: string;
}

export const BRAND_PILLARS: BrandPillar[] = [
  {
    number: '01',
    title: 'Radical Transparency',
    summary: 'Every Valencia orange is washed and pressed live in full sight—zero back-of-house hiding.',
  },
  {
    number: '02',
    title: 'Human-Centric, Not Robotic',
    summary: 'Warm eye-to-eye hospitality from real people—never cold vending machines dispensing products without emotion.',
  },
  {
    number: '03',
    title: 'Global Harvest, Pressed Live',
    summary: 'Counter-seasonal South Africa & Egypt Valencia oranges cold-pressed to order in 25–30 seconds—zero added sugar.',
  },
  {
    number: '04',
    title: 'Genuine Care for Your Health',
    summary: 'Thoughtful pairings—almonds, soaked chia & basil seeds, fresh ginger, and mineral salt—restore natural fiber balance.',
  },
];

export interface MenuVariant {
  id: 'pure' | 'chia-basil' | 'ginger-salt';
  rankTag: string;
  mixPercent: string;
  name: string;
  volume: string;
  priceIndex: 0 | 1 | 2;
  summary: string;
  highlights: [string, string];
  fiberNote: string;
  ingredients: string[];
}

export const MENU_VARIANTS: MenuVariant[] = [
  {
    id: 'pure',
    rankTag: '01 · Flagship',
    mixPercent: '55% Mix',
    name: 'Pure Squeeze',
    volume: '250 ml',
    priceIndex: 0,
    summary: '100% cold-pressed imported Valencia orange juice poured live—available with an optional 10-almond fiber pack.',
    highlights: ['100% Cold-Pressed', 'Zero Added Sugar'],
    fiberNote: 'Pair with 10 whole almonds to balance natural fruit sugars with whole-food fiber and healthy fats.',
    ingredients: [
      'Imported South African / Egyptian Valencia oranges',
      'Optional sealed sachet of 10 whole almonds',
      'Zero concentrates, syrups, or preservatives',
    ],
  },
  {
    id: 'chia-basil',
    rankTag: '02 · Hydration',
    mixPercent: '27.5% Mix',
    name: 'Chia & Basil Spark',
    volume: '300 ml',
    priceIndex: 1,
    summary: 'Pure Valencia orange juice infused with freshly hydrated chia and sabja basil seeds for fiber and clean cabin hydration.',
    highlights: ['Soaked Chia & Basil', 'Steady Energy'],
    fiberNote: 'Pre-hydrated chia and basil seeds replenish soluble fiber left behind during cold-pressing.',
    ingredients: [
      '100% cold-pressed Valencia orange juice',
      'Pre-soaked organic chia and basil (sabja) seeds',
      'Natural plant omega-3 and sustained hydration',
    ],
  },
  {
    id: 'ginger-salt',
    rankTag: '03 · Wellness',
    mixPercent: '17.5% Mix',
    name: 'Ginger Zest & Salt',
    volume: '300 ml',
    priceIndex: 2,
    summary: 'Cold-pressed Valencia orange elevated with fresh ginger juice, mineral salt, and a bright citrus twist for flight recovery.',
    highlights: ['Fresh Ginger Juice', 'Mineral Salt'],
    fiberNote: 'Natural electrolytes and fresh gingerols settle digestion and combat dry-cabin fatigue.',
    ingredients: [
      '100% cold-pressed Valencia orange juice',
      'Freshly pressed ginger root juice and zest',
      'Trace Himalayan mineral salt crystals',
    ],
  },
];

export interface DemandFunnelStep {
  step: string;
  value: string;
  detail: string;
  accent?: 'orange' | 'mint' | 'default';
}

export const DEMAND_FUNNEL: DemandFunnelStep[] = [
  {
    step: '01 · Pier Traffic',
    value: '8,000',
    detail: 'Daily departing passengers across gate waves',
    accent: 'default',
  },
  {
    step: '02 · 25% Filter',
    value: '2,000',
    detail: 'High spending power & premium brand openness',
    accent: 'default',
  },
  {
    step: '03 · 30% Filter',
    value: '600',
    detail: 'Health-conscious flyers avoiding pre-flight sugar',
    accent: 'mint',
  },
  {
    step: '04 · 12–25% Capture',
    value: '72–150',
    detail: 'Daily cups sold (Base target: 90–108/day)',
    accent: 'orange',
  },
];

export interface ComparisonRow {
  criterion: string;
  citraaha: string;
  packaged: string;
  cafes: string;
  lounges: string;
  isPriceRow?: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Experience & Care',
    citraaha: 'Human-crafted open press & visible peel wash',
    packaged: 'Robotic vending / opaque bottling',
    cafes: 'Hidden back-of-house prep',
    lounges: 'Pre-poured buffet dispensers',
  },
  {
    criterion: 'Service Speed',
    citraaha: '20–30 sec live pour',
    packaged: 'Grab-and-go cooler',
    cafes: '4–7 min espresso queue',
    lounges: 'Entry queue + far from gate',
  },
  {
    criterion: 'Cabin Wellness',
    citraaha: 'Natural electrolytes + fiber seeds',
    packaged: 'High sugar / crash',
    cafes: 'Diuretic caffeine / heavy dairy',
    lounges: 'Concentrate juices',
  },
  {
    criterion: 'Price Range',
    citraaha: '₹324–₹396',
    packaged: '₹120–₹220',
    cafes: '₹320–₹480',
    lounges: '₹1,500+ entry / card',
    isPriceRow: true,
  },
];

export interface EditableMetric {
  id: string;
  label: string;
  value: string;
  unitNote: string;
  context: string;
}

export interface FounderProfile {
  name: string;
  role: string;
  location: string;
  initials: string;
  linkedinUrl: string;
  bio: string;
  conviction: string;
}

export interface PitchDeckState {
  editableMetrics: EditableMetric[];
  founderProfile: FounderProfile;
}

export const DEFAULT_PITCH_STATE: PitchDeckState = {
  editableMetrics: [
    {
      id: 'payback',
      label: 'Target Payback Period',
      value: '4.1 mos',
      unitNote: 'At 90 cups/day Domestic base',
      context: 'Drops to 2.4 months in International concourses.',
    },
    {
      id: 'economics',
      label: 'Contribution Margin',
      value: '₹236 / cup',
      unitNote: '67.6% margin on ₹349 avg price',
      context: '₹113 avg variable cost; 38.6 cups/day covers full ₹2.73L fixed overhead.',
    },
    {
      id: 'footprint',
      label: 'Compact Kiosk Footprint',
      value: '80 sq ft',
      unitNote: '₹15,00,000 est. startup CapEx',
      context: 'Open walk-in oak deck with 6 ft curved glass wall & citrus halo.',
    },
  ],
  founderProfile: {
    name: 'Srinivas Majji',
    role: 'Founder, Citraaha',
    location: 'Hyderabad, India · Airport Beverage Innovation',
    initials: 'SM',
    linkedinUrl: 'https://www.linkedin.com/in/sreenivasmajji',
    bio: 'Building India’s most transparent airport cold-pressed citrus concept—rooted in genuine care for travelers’ health and warm, human-centric hospitality rather than robotic machines that serve without emotion.',
    conviction:
      'Every traveler deserves to watch real fruit become real nourishment in 30 seconds—zero concentrates, zero hidden drama.',
  },
};

export const PITCH_STORAGE_KEY = 'citraaha_pitch_deck_v4';

export function loadPitchState(): PitchDeckState {
  if (typeof window === 'undefined') return DEFAULT_PITCH_STATE;
  try {
    const raw = window.localStorage.getItem(PITCH_STORAGE_KEY);
    if (!raw) return DEFAULT_PITCH_STATE;
    const parsed = JSON.parse(raw) as Partial<PitchDeckState>;
    if (!parsed || !Array.isArray(parsed.editableMetrics) || !parsed.founderProfile) {
      return DEFAULT_PITCH_STATE;
    }
    return {
      editableMetrics: DEFAULT_PITCH_STATE.editableMetrics.map((fallback) => {
        const match = parsed.editableMetrics?.find((item) => item.id === fallback.id);
        return match ? { ...fallback, ...match } : fallback;
      }),
      founderProfile: {
        ...DEFAULT_PITCH_STATE.founderProfile,
        ...parsed.founderProfile,
      },
    };
  } catch {
    return DEFAULT_PITCH_STATE;
  }
}

export function savePitchState(state: PitchDeckState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PITCH_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function resetPitchState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PITCH_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
