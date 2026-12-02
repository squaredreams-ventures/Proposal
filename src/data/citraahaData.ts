import pillarTransparencyImg from '../assets/images/pillar_transparency_triball_1796050071908.jpg';
import pillarHumanCentricImg from '../assets/images/pillar_human_centric_1796039745859.jpg';
import pillarGlobalHarvestImg from '../assets/images/pillar_global_harvest_1796039747458.jpg';
import pillarHealthCareImg from '../assets/images/pillar_health_care_1796039747157.jpg';
import menuPureSqueezeImg from '../assets/images/pp_cup_pure_squeeze_transparent.png';
import menuChiaBasilImg from '../assets/images/pp_cup_chia_basil_transparent.png';
import menuGingerZestImg from '../assets/images/pp_cup_ginger_zest_transparent.png';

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
  capex: 2850000,
  fixedBreakdown: [
    { label: 'Airport Rent', amount: 208000 },
    { label: 'Staff Payroll', amount: 50000 },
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
  image: string;
  imageAlt: string;
}

export const BRAND_PILLARS: BrandPillar[] = [
  {
    number: '01',
    title: 'Radical Transparency',
    summary: 'Every Valencia orange is washed and pressed live in full sight—zero back-of-house hiding.',
    image: pillarTransparencyImg,
    imageAlt:
      'Commercial automatic orange juice machine with clear polycarbonate window displaying its tri-ball rotary squeezing system pressing fresh Valencia oranges live in a bright airport terminal',
  },
  {
    number: '02',
    title: 'Human-Centric, Not Robotic',
    summary:
      'We are socially responsible for meaningful employment and inclusivity—delivering warm, eye-to-eye hospitality from real people, never emotionless robots.',
    image: pillarHumanCentricImg,
    imageAlt:
      'Smiling Citraaha barista in a crisp ivory apron handing a freshly pressed glass of Valencia orange juice across a warm oak airport counter to a traveler',
  },
  {
    number: '03',
    title: 'Global Harvest, Pressed Live',
    summary: 'Counter-seasonal South Africa & Egypt Valencia oranges cold-pressed to order in 25–30 seconds—zero added sugar.',
    image: pillarGlobalHarvestImg,
    imageAlt:
      'Sun-drenched citrus grove with ripe Valencia oranges on leafy green branches above a wooden harvest crate brimming with fresh whole oranges',
  },
  {
    number: '04',
    title: 'Genuine Care for Your Health',
    summary: 'Thoughtful pairings—almonds, soaked chia & basil seeds, fresh ginger, and mineral salt—restore natural fiber balance.',
    image: pillarHealthCareImg,
    imageAlt:
      'Fresh cold-pressed Valencia orange juice on bright travertine alongside whole almonds, hydrated chia and basil seeds, fresh ginger slices, pink mineral salt, and mint leaves',
  },
];

export type AddOnId = 'chia' | 'basil' | 'ginger' | 'mint';

export interface MenuAddOn {
  id: AddOnId;
  name: string;
  shortLabel: string;
  price: number;
  extraPrice: number;
  varCost: number;
  benefit: string;
  prepNote: string;
  accentHex: string;
}

export const MENU_ADDONS: MenuAddOn[] = [
  {
    id: 'chia',
    name: 'Chia Seeds',
    shortLabel: 'Chia Seeds',
    price: 25,
    extraPrice: 15,
    varCost: 7,
    benefit: '+2g soluble fiber · Steady energy',
    prepNote: 'Pre-soaked 12h in chilled glass jars',
    accentHex: '#141413',
  },
  {
    id: 'basil',
    name: 'Basil Seeds (Sabja)',
    shortLabel: 'Basil Seeds',
    price: 20,
    extraPrice: 15,
    varCost: 5,
    benefit: 'Natural cooling · Cabin hydration',
    prepNote: 'Hydrated fresh every morning',
    accentHex: '#15803D',
  },
  {
    id: 'ginger',
    name: 'Fresh Ginger Juice',
    shortLabel: 'Ginger Juice',
    price: 25,
    extraPrice: 15,
    varCost: 7,
    benefit: 'Digestion & flight-nausea relief',
    prepNote: '15 ml cold-pressed shot poured live',
    accentHex: '#D97706',
  },
  {
    id: 'mint',
    name: 'Fresh Mint',
    shortLabel: 'Fresh Mint',
    price: 15,
    extraPrice: 10,
    varCost: 4,
    benefit: 'Crisp aroma · Instant palate lift',
    prepNote: 'Hand-clapped emerald sprigs on pour',
    accentHex: '#16A34A',
  },
];

export interface CombinationInsight {
  title: string;
  healthEffect: string;
  serveTime: string;
}

export function getCombinationInsight(
  variantId: MenuVariant['id'],
  selectedAddOns: AddOnId[]
): CombinationInsight {
  const active = new Set<AddOnId>(selectedAddOns);
  const hasChia = active.has('chia') || variantId === 'chia-basil';
  const hasBasil = active.has('basil') || variantId === 'chia-basil';
  const hasGinger = active.has('ginger') || variantId === 'ginger-salt';
  const hasMint = active.has('mint');

  if (selectedAddOns.length === 0) {
    return {
      title: 'Signature House Recipe',
      healthEffect: 'Balanced as designed by Citraaha—add any botanical booster above to customize live.',
      serveTime: '25–30 sec',
    };
  }

  if (hasChia && hasBasil && hasGinger && hasMint) {
    return {
      title: 'Full Cabin Wellness Elixir',
      healthEffect:
        'Maximum soluble fiber from soaked chia & sabja slows fruit sugar release, while fresh gingerols settle digestion and hand-clapped mint cools dry cabin airways.',
      serveTime: '32–35 sec',
    };
  }

  if ((hasChia || hasBasil) && hasGinger && hasMint) {
    return {
      title: 'Fiber + Zest + Cooling Triad',
      healthEffect:
        'Prebiotic seed fiber pairs with warming ginger juice and crisp mint aroma—sustained hydration plus gentle flight-recovery balance.',
      serveTime: '32–35 sec',
    };
  }

  if ((hasChia || hasBasil) && hasGinger) {
    return {
      title: 'Gut-Shield & Steady Energy',
      healthEffect:
        'Hydrated seed fiber buffers natural citrus sugars while fresh cold-pressed ginger wakes up digestion before boarding.',
      serveTime: '30–35 sec',
    };
  }

  if (hasGinger && hasMint) {
    return {
      title: 'Zesty-Cool Flight Recovery',
      healthEffect:
        'Fresh ginger heat meets crisp crushed mint—brightens flavor without added sugar and eases travel fatigue.',
      serveTime: '30–32 sec',
    };
  }

  if (hasChia && hasBasil && hasMint) {
    return {
      title: 'Triple-Cool Hydration Boost',
      healthEffect:
        'Dual-seed fiber suspension finished with fragrant mint for deep cooling hydration on warm departure concourses.',
      serveTime: '30–32 sec',
    };
  }

  if (hasChia && hasBasil) {
    return {
      title: 'Dual-Seed Soluble Fiber Matrix',
      healthEffect:
        'Combines omega-3 rich chia with cooling sabja basil seeds to restore natural juice fiber and keep energy steady for 3+ hours.',
      serveTime: '30–32 sec',
    };
  }

  if (hasChia && hasMint) {
    return {
      title: 'Crisp Fiber Refresher',
      healthEffect:
        'Sustained chia fiber meets cool hand-clapped mint—light, aromatic, and refreshing before security or boarding.',
      serveTime: '30–32 sec',
    };
  }

  if (hasBasil && hasMint) {
    return {
      title: 'Cooling Botanical Lift',
      healthEffect:
        'Traditional cooling sabja basil seeds paired with fresh mint sprigs calm dehydration and brighten pure Valencia sweetness.',
      serveTime: '30–32 sec',
    };
  }

  if (active.has('chia')) {
    return {
      title: 'Soluble Fiber Upgrade',
      healthEffect:
        'Adds 2g plant fiber and natural omega-3s that slow sugar absorption without altering pure orange taste.',
      serveTime: '30–32 sec',
    };
  }

  if (active.has('basil')) {
    return {
      title: 'Cooling Hydration Upgrade',
      healthEffect:
        'Soft, hydrated sabja pearls lock in moisture and deliver a subtle cooling finish ideal for dry aircraft cabins.',
      serveTime: '30–32 sec',
    };
  }

  if (active.has('ginger')) {
    return {
      title: 'Cold-Pressed Ginger Kick',
      healthEffect:
        'A 15 ml shot of raw ginger juice adds crisp warmth, natural antioxidants, and gentle stomach comfort mid-journey.',
      serveTime: '30–32 sec',
    };
  }

  return {
    title: 'Aromatic Mint Finish',
    healthEffect:
      'Hand-clapped fresh mint leaves release natural essential oils on the first sip—clean, bright, and zero calories.',
    serveTime: '28–30 sec',
  };
}

export type CupPrintStyle = 'icon' | 'wordmark-vertical';

export interface MenuVariant {
  id: 'pure' | 'chia-basil' | 'ginger-salt';
  rankTag: string;
  mixPercent: string;
  name: string;
  volume: string;
  priceIndex: 0 | 1 | 2;
  image: string;
  imageAlt: string;
  cupPrint: CupPrintStyle;
  includedAddOns: AddOnId[];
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
    image: menuPureSqueezeImg,
    imageAlt:
      'Thickened frosted PP takeaway cup printed with the white Citraaha droplet icon, clear snap lid, and red heart stopper filled with cold-pressed Valencia orange juice beside ten whole almonds',
    cupPrint: 'icon',
    includedAddOns: [],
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
    image: menuChiaBasilImg,
    imageAlt:
      'Thickened frosted PP takeaway cup printed with the vertical white citraaha: wordmark, clear snap lid, and red heart stopper filled with Valencia orange juice, suspended chia and sabja basil seeds, and fresh basil leaves',
    cupPrint: 'wordmark-vertical',
    includedAddOns: ['chia', 'basil'],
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
    image: menuGingerZestImg,
    imageAlt:
      'Thickened frosted PP takeaway cup printed with the white Citraaha droplet icon, clear snap lid, and red heart stopper filled with Valencia orange juice, fresh orange zest, mint, sliced ginger root, and pink mineral salt',
    cupPrint: 'icon',
    includedAddOns: ['ginger'],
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
  background: string;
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
      value: '7.8 mos',
      unitNote: 'At 90 cups/day Domestic base',
      context: 'Drops to 4.5 months in International concourses.',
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
      value: '100 sq ft',
      unitNote: '₹28,50,000 est. startup CapEx',
      context: 'Open walk-in oak deck with 6 ft curved glass wall & citrus halo.',
    },
  ],
  founderProfile: {
    name: 'Srinivas Majji',
    role: 'Founder, Citraaha',
    location: 'Hyderabad, India · Airport Beverage Innovation',
    initials: 'SM',
    linkedinUrl: 'https://www.linkedin.com/in/sreenivasmajji',
    background:
      'A problem solver at heart—having spent years solving digital problems for consumers while traveling across global hubs. Human-centric design solutions with aesthetic solutioning are my core competencies, now brought home to reimagine airport refreshment in India.',
    bio: 'Building India’s most transparent airport cold-pressed citrus concept—rooted in genuine care for travelers’ health, social responsibility for employment and inclusivity, and warm human hospitality.',
    conviction:
      'Every traveler deserves to watch real fruit become real nourishment in 30 seconds—zero concentrates, zero hidden drama.',
  },
};

export const PITCH_STORAGE_KEY = 'citraaha_pitch_deck_v8';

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
