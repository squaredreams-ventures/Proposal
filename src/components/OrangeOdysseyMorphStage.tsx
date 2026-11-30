import React from 'react';
import { MotionValue, motion, useTransform } from 'motion/react';

interface OrangeOdysseyMorphStageProps {
  /** Spring-smoothed scroll progress across the Orange Odyssey (0..1) */
  progress: MotionValue<number>;
}

interface ExplodedSegmentProps {
  progress: MotionValue<number>;
  angleDeg: number;
  index: number;
}

/**
 * Individual Valencia citrus segment that fans radially outward during
 * deconstruction (0.68 -> 0.78) and compresses smoothly into the cold-press
 * extraction zone (0.78 -> 0.89).
 */
function ExplodedCitrusSegment({ progress, angleDeg, index }: ExplodedSegmentProps) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const explodeDist = 38 + (index % 2) * 8;
  const pressDist = 10;

  const dx = useTransform(
    progress,
    [0.67, 0.72, 0.78, 0.86, 0.92],
    [0, Math.cos(rad) * explodeDist, Math.cos(rad) * (explodeDist * 0.95), Math.cos(rad) * pressDist, 0]
  );
  const dy = useTransform(
    progress,
    [0.67, 0.72, 0.78, 0.86, 0.92],
    [0, Math.sin(rad) * explodeDist, Math.sin(rad) * (explodeDist * 0.95), Math.sin(rad) * pressDist + 16, 28]
  );
  const segScale = useTransform(
    progress,
    [0.67, 0.72, 0.79, 0.87, 0.92],
    [0.86, 1.0, 0.98, 0.52, 0.18]
  );
  const segOpacity = useTransform(
    progress,
    [0.66, 0.69, 0.84, 0.91],
    [0, 1, 0.95, 0]
  );

  return (
    <motion.g style={{ x: dx, y: dy, scale: segScale, opacity: segOpacity }}>
      <g transform={`rotate(${angleDeg})`}>
        {/* Translucent teardrop Valencia juice wedge */}
        <path
          d="M 0 -10 L -19 -68 A 72 72 0 0 1 19 -68 Z"
          fill="url(#citraaha-segment-grad)"
          stroke="#FFF7EC"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Crisp internal juice vesicle shimmer */}
        <path
          d="M 0 -22 L -9 -56 A 56 56 0 0 1 9 -56 Z"
          fill="#FFD18A"
          opacity="0.45"
        />
      </g>
    </motion.g>
  );
}

/**
 * Scroll-driven Framer Motion morphing visual stage:
 * 0.00 - 0.30 : Sunlit Valencia orange on tree branch in Egypt & South Africa
 * 0.30 - 0.64 : Detaches & morphs into 4°C cold-chain transport to India, Hyderabad
 * 0.64 - 0.86 : Visible peel wash & architectural deconstruction into cold-press rollers
 * 0.80 - 1.00 : Live cold-pressed golden stream filling crystal glass with mint & chia
 */
export function OrangeOdysseyMorphStage({ progress }: OrangeOdysseyMorphStageProps) {
  // Subtle stage breathing / editorial depth perspective
  const stageRotate = useTransform(progress, [0, 0.5, 1], [0, -0.8, 0]);

  // ---------------------------------------------------------------------------
  // STAGE 1: TREE BRANCH IN EGYPT / SOUTH AFRICA (0.00 -> 0.32)
  // ---------------------------------------------------------------------------
  const orchardGlowOpacity = useTransform(progress, [0, 0.22, 0.34], [1, 0.9, 0]);
  const branchX = useTransform(progress, [0, 0.18, 0.34], [0, 14, 190]);
  const branchY = useTransform(progress, [0, 0.18, 0.34], [0, -10, -135]);
  const branchRotate = useTransform(progress, [0, 0.18, 0.34], [0, -3, -16]);
  const branchOpacity = useTransform(progress, [0, 0.22, 0.33], [1, 1, 0]);
  const leafSway = useTransform(progress, [0, 0.15, 0.28], [0, 5, -6]);
  const stemDetachOpacity = useTransform(progress, [0, 0.21, 0.27], [1, 1, 0]);

  // ---------------------------------------------------------------------------
  // CONTINUOUS HERO VALENCIA ORANGE (0.00 -> 0.70)
  // Morphs seamlessly: hangs on branch -> detaches -> cold-chain payload -> kiosk fruit
  // ---------------------------------------------------------------------------
  const heroX = useTransform(
    progress,
    [0, 0.2, 0.34, 0.45, 0.56, 0.66, 0.7],
    [340, 340, 244, 384, 496, 340, 340]
  );
  const heroY = useTransform(
    progress,
    [0, 0.2, 0.34, 0.45, 0.56, 0.66, 0.7],
    [332, 344, 232, 232, 308, 268, 268]
  );
  const heroScale = useTransform(
    progress,
    [0, 0.2, 0.34, 0.46, 0.56, 0.66, 0.7],
    [1.04, 1.06, 0.22, 0.2, 0.24, 0.94, 0.94]
  );
  const heroRotate = useTransform(
    progress,
    [0, 0.2, 0.36, 0.56, 0.66],
    [0, -4, 24, 62, 0]
  );
  const heroOpacity = useTransform(progress, [0, 0.66, 0.695], [1, 1, 0]);
  const calyxOpacity = useTransform(progress, [0, 0.24, 0.32], [1, 0.9, 0]);

  // ---------------------------------------------------------------------------
  // STAGE 2: TRANSPORT CORRIDOR — EGYPT & SOUTH AFRICA -> HYDERABAD (0.26 -> 0.64)
  // ---------------------------------------------------------------------------
  const mapOpacity = useTransform(progress, [0.24, 0.33, 0.55, 0.64], [0, 1, 1, 0]);
  const mapScale = useTransform(progress, [0.24, 0.35, 0.56, 0.64], [0.9, 1.0, 1.02, 1.1]);
  const routeEgyptLength = useTransform(progress, [0.3, 0.54], [0, 1]);
  const routeSALength = useTransform(progress, [0.32, 0.56], [0, 1]);

  // Cold-chain transit halo & aircraft silhouette moving alongside payload
  const carrierOpacity = useTransform(progress, [0.3, 0.35, 0.54, 0.59], [0, 1, 1, 0]);
  const carrierX = useTransform(progress, [0.32, 0.44, 0.56], [244, 384, 496]);
  const carrierY = useTransform(progress, [0.32, 0.44, 0.56], [232, 232, 308]);
  const carrierRotate = useTransform(progress, [0.32, 0.44, 0.56], [-12, 16, 32]);
  const saCarrierX = useTransform(progress, [0.34, 0.45, 0.56], [224, 388, 496]);
  const saCarrierY = useTransform(progress, [0.34, 0.45, 0.56], [504, 434, 308]);
  const saCarrierOpacity = useTransform(progress, [0.33, 0.38, 0.54, 0.59], [0, 0.95, 0.95, 0]);
  const hydRingScale = useTransform(progress, [0.46, 0.56, 0.62], [0.5, 1.15, 1.4]);
  const hydRingOpacity = useTransform(progress, [0.46, 0.55, 0.62], [0, 1, 0]);

  // ---------------------------------------------------------------------------
  // STAGE 3: VISIBLE PEEL WASH & DECONSTRUCTION INTO EXTRACTION (0.60 -> 0.92)
  // ---------------------------------------------------------------------------
  const kioskFrameOpacity = useTransform(progress, [0.59, 0.67, 1], [0, 1, 1]);
  const washOpacity = useTransform(progress, [0.61, 0.66, 0.72], [0, 1, 0]);
  const washScale = useTransform(progress, [0.61, 0.67, 0.72], [0.72, 1.08, 1.32]);
  const washDropY = useTransform(progress, [0.61, 0.72], [-32, 24]);

  // Deconstructed Outer Peel Hemispheres (origin at 340, 268)
  const leftPeelX = useTransform(progress, [0.68, 0.77, 0.88, 0.96], [340, 212, 188, 174]);
  const leftPeelY = useTransform(progress, [0.68, 0.77, 0.88, 0.96], [268, 256, 250, 244]);
  const leftPeelRotate = useTransform(progress, [0.68, 0.77, 0.88], [0, -28, -42]);
  const rightPeelX = useTransform(progress, [0.68, 0.77, 0.88, 0.96], [340, 468, 492, 506]);
  const rightPeelY = useTransform(progress, [0.68, 0.77, 0.88, 0.96], [268, 256, 250, 244]);
  const rightPeelRotate = useTransform(progress, [0.68, 0.77, 0.88], [0, 28, 42]);
  const peelShellOpacity = useTransform(progress, [0.665, 0.695, 0.86, 0.95], [0, 1, 0.85, 0.16]);

  // Exploded inner white pith membrane ring
  const pithOpacity = useTransform(progress, [0.67, 0.72, 0.8], [0, 0.9, 0]);
  const pithScale = useTransform(progress, [0.67, 0.74, 0.8], [0.92, 1.18, 1.34]);

  // Commercial Cold-Press Extraction Rollers (slide in & counter-rotate)
  const rollerOpacity = useTransform(progress, [0.72, 0.77, 0.91, 0.98], [0, 1, 0.95, 0.35]);
  const rollerLeftX = useTransform(progress, [0.72, 0.81, 0.88], [166, 262, 272]);
  const rollerRightX = useTransform(progress, [0.72, 0.81, 0.88], [514, 418, 408]);
  const rollerLeftRotate = useTransform(progress, [0.72, 0.94], [0, 220]);
  const rollerRightRotate = useTransform(progress, [0.72, 0.94], [0, -220]);

  // ---------------------------------------------------------------------------
  // STAGE 4: LIVE EXTRACTION STREAM & CRYSTAL GLASS PURE POUR (0.74 -> 1.00)
  // ---------------------------------------------------------------------------
  const streamLength = useTransform(progress, [0.77, 0.87], [0, 1]);
  const streamOpacity = useTransform(progress, [0.76, 0.8, 0.94, 0.99], [0, 1, 1, 0.55]);
  const drop1Y = useTransform(progress, [0.78, 0.96], [308, 488]);
  const drop2Y = useTransform(progress, [0.81, 0.98], [302, 468]);
  const dropOpacity = useTransform(progress, [0.78, 0.83, 0.95, 0.99], [0, 1, 0.9, 0]);

  const glassOpacity = useTransform(progress, [0.73, 0.81, 1], [0, 1, 1]);
  const glassY = useTransform(progress, [0.73, 0.82, 1], [54, 0, -10]);

  // Liquid column rising cleanly inside clipped crystal glass (y: 574 empty -> 434 full)
  const juiceFillY = useTransform(progress, [0.79, 0.89, 0.97], [574, 486, 434]);
  const meniscusOpacity = useTransform(progress, [0.8, 0.84, 1], [0, 1, 1]);

  // Fiber-conscious mint garnish & chia accents settling on finished glass
  const garnishOpacity = useTransform(progress, [0.89, 0.96], [0, 1]);
  const garnishY = useTransform(progress, [0.89, 0.97], [-24, 0]);
  const garnishRotate = useTransform(progress, [0.89, 0.97], [-14, 0]);

  // Architectural callout ticks (unboxed, hairline typography)
  const labelOrchardOpacity = useTransform(progress, [0, 0.2, 0.29], [1, 1, 0]);
  const labelTransitOpacity = useTransform(progress, [0.3, 0.36, 0.54, 0.61], [0, 1, 1, 0]);
  const labelDeconstructOpacity = useTransform(progress, [0.68, 0.74, 0.86, 0.92], [0, 1, 1, 0]);
  const labelPourOpacity = useTransform(progress, [0.89, 0.95, 1], [0, 1, 1]);

  return (
    <motion.div
      style={{ rotate: stageRotate }}
      className="relative w-full h-full flex items-center justify-center select-none will-change-transform"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 680 680"
        className="w-full h-full max-w-[660px] max-h-[660px] overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Warm sunlight aura behind orchard branch */}
          <radialGradient id="citraaha-sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE6C2" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#FFF4E5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FAF8F5" stopOpacity="0" />
          </radialGradient>

          {/* Realistic sculptural Valencia orange peel gradient */}
          <radialGradient id="citraaha-peel-grad" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFBC5E" />
            <stop offset="38%" stopColor="#F58220" />
            <stop offset="78%" stopColor="#DF6606" />
            <stop offset="100%" stopColor="#B84B00" />
          </radialGradient>

          {/* Secondary orchard orange softer depth gradient */}
          <radialGradient id="citraaha-peel-soft" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FFCA7A" />
            <stop offset="55%" stopColor="#F5963E" />
            <stop offset="100%" stopColor="#D66D14" />
          </radialGradient>

          {/* Translucent citrus segment gradient */}
          <linearGradient id="citraaha-segment-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF9E32" />
            <stop offset="65%" stopColor="#F58220" />
            <stop offset="100%" stopColor="#FFBA5A" />
          </linearGradient>

          {/* Glossy leaf gradient */}
          <linearGradient id="citraaha-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22994D" />
            <stop offset="55%" stopColor="#15803D" />
            <stop offset="100%" stopColor="#0E5A2B" />
          </linearGradient>

          {/* Brushed stainless & champagne brass roller gradient */}
          <linearGradient id="citraaha-steel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F5F4" />
            <stop offset="45%" stopColor="#D6D3D1" />
            <stop offset="100%" stopColor="#A8A29E" />
          </linearGradient>

          {/* Golden juice column & stream gradient */}
          <linearGradient id="citraaha-juice-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E66C07" />
            <stop offset="35%" stopColor="#FF9933" />
            <stop offset="72%" stopColor="#F58220" />
            <stop offset="100%" stopColor="#D96200" />
          </linearGradient>

          {/* Crystal glass subtle sheen */}
          <linearGradient id="citraaha-glass-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="80%" stopColor="#E7E5E4" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.55" />
          </linearGradient>

          {/* Inner clip shape for crystal tumbler liquid column */}
          <clipPath id="citraaha-glass-clip">
            <path d="M 282 414 L 398 414 L 386 574 C 385 579 380 582 374 582 L 306 582 C 300 582 295 579 294 574 Z" />
          </clipPath>
        </defs>

        {/* Subtle architectural studio compass backdrop ring (constant anchor) */}
        <circle
          cx="340"
          cy="340"
          r="268"
          stroke="#E7E5E4"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.7"
        />

        {/* =================================================================== */}
        {/* STAGE 1: SUNLIT VALENCIA TREE BRANCH (EGYPT & SOUTH AFRICA)         */}
        {/* =================================================================== */}
        <motion.circle
          cx="372"
          cy="264"
          r="215"
          fill="url(#citraaha-sun-glow)"
          style={{ opacity: orchardGlowOpacity }}
        />

        <motion.g
          style={{
            x: branchX,
            y: branchY,
            rotate: branchRotate,
            opacity: branchOpacity,
          }}
        >
          {/* Distant orchard Valencia orange for layered grove depth */}
          <g opacity="0.82">
            <path
              d="M 526 154 C 522 178 518 194 514 208"
              stroke="#6D4E32"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <circle cx="510" cy="248" r="42" fill="url(#citraaha-peel-soft)" />
            <ellipse cx="496" cy="232" rx="11" ry="7" transform="rotate(-24 496 232)" fill="#FFE7C2" opacity="0.55" />
            <path d="M 505 206 L 514 212 L 522 205 L 516 215 L 506 214 Z" fill="#15803D" />
          </g>

          {/* Main sweeping woody citrus bough entering from top right */}
          <path
            d="M 696 108 C 602 128 520 148 434 174 C 362 195 278 206 184 224"
            stroke="#5C4128"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 696 104 C 602 124 520 144 434 170 C 362 191 278 202 184 220"
            stroke="#8B6642"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Upper secondary citrus twig */}
          <path
            d="M 488 156 C 456 132 426 116 392 106"
            stroke="#65482D"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Lower secondary twig left */}
          <path
            d="M 276 205 C 244 192 222 180 198 164"
            stroke="#65482D"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Layered Botanical Citrus Leaves with gentle scroll sway */}
          <motion.g style={{ rotate: leafSway }}>
            {/* Large Hero Leaf Right of Stem */}
            <g transform="translate(362 186) rotate(-26)">
              <path
                d="M 0 0 C 32 -32 82 -34 114 -2 C 80 28 32 30 0 0 Z"
                fill="url(#citraaha-leaf-grad)"
              />
              <path d="M 4 0 Q 54 -4 104 -2" stroke="#86EFAC" strokeWidth="1.5" opacity="0.6" />
              <path d="M 36 -2 L 54 -14 M 62 -2 L 78 -11 M 42 0 L 60 12" stroke="#86EFAC" strokeWidth="1" opacity="0.4" />
            </g>

            {/* Hero Leaf Left of Stem */}
            <g transform="translate(324 192) rotate(154)">
              <path
                d="M 0 0 C 28 -28 74 -30 104 -2 C 72 24 28 26 0 0 Z"
                fill="url(#citraaha-leaf-grad)"
              />
              <path d="M 4 0 Q 48 -2 94 -2" stroke="#86EFAC" strokeWidth="1.4" opacity="0.55" />
            </g>

            {/* Upper Canopy Leaf */}
            <g transform="translate(432 132) rotate(-142)">
              <path
                d="M 0 0 C 24 -22 62 -24 88 -2 C 62 20 24 22 0 0 Z"
                fill="#166534"
              />
              <path d="M 4 0 Q 42 -2 78 -2" stroke="#86EFAC" strokeWidth="1.2" opacity="0.45" />
            </g>

            {/* Far Right Accent Leaf */}
            <g transform="translate(556 144) rotate(22)">
              <path
                d="M 0 0 C 26 -24 66 -26 94 -2 C 66 22 26 24 0 0 Z"
                fill="url(#citraaha-leaf-grad)"
              />
              <path d="M 4 0 Q 44 -2 86 -2" stroke="#86EFAC" strokeWidth="1.2" opacity="0.5" />
            </g>

            {/* Tip Leaf Left */}
            <g transform="translate(202 216) rotate(168)">
              <path
                d="M 0 0 C 20 -18 52 -20 74 -2 C 52 16 20 18 0 0 Z"
                fill="#15803D"
              />
              <path d="M 4 0 Q 34 -2 66 -2" stroke="#86EFAC" strokeWidth="1.1" opacity="0.5" />
            </g>
          </motion.g>

          {/* Delicate White Citrus Blossoms */}
          <g transform="translate(238 188)">
            <circle cx="0" cy="-9" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="8.5" cy="-3" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="5.5" cy="7.5" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="-5.5" cy="7.5" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="-8.5" cy="-3" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="0" cy="0" r="4.2" fill="#F59E0B" />
          </g>
          <g transform="translate(404 112) scale(0.8)">
            <circle cx="0" cy="-9" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="8.5" cy="-3" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="5.5" cy="7.5" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="-5.5" cy="7.5" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="-8.5" cy="-3" r="6" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="1" />
            <circle cx="0" cy="0" r="4.2" fill="#F59E0B" />
          </g>

          {/* Hanging Stem connecting branch to Hero Orange */}
          <motion.path
            d="M 340 192 C 339 208 340 220 340 232"
            stroke="#5C4128"
            strokeWidth="7"
            strokeLinecap="round"
            style={{ opacity: stemDetachOpacity }}
          />
        </motion.g>

        {/* Unboxed Orchard Coordinate Annotation */}
        <motion.g style={{ opacity: labelOrchardOpacity }}>
          <line x1="340" y1="472" x2="340" y2="508" stroke="#D6D3D1" strokeWidth="1" />
          <text
            x="340"
            y="526"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#141413"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            VALENCIA GROVES · EGYPT &amp; SOUTH AFRICA
          </text>
          <text
            x="340"
            y="545"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#78716C"
            fontSize="10.5"
          >
            30.0°N Nile Delta (Nov–Apr) · 25.7°S Limpopo (May–Oct)
          </text>
        </motion.g>

        {/* =================================================================== */}
        {/* STAGE 2: ARCHITECTURAL COLD-CHAIN TRANSPORT MAP (AFRICA -> HYDERABAD) */}
        {/* =================================================================== */}
        <motion.g
          style={{
            opacity: mapOpacity,
            scale: mapScale,
            transformOrigin: '340px 340px',
          }}
        >
          {/* Minimalist Latitude/Longitude Graticule Lines */}
          <path d="M 88 232 Q 340 202 592 232" stroke="#E7E5E4" strokeWidth="1" />
          <path d="M 76 340 Q 340 326 604 340" stroke="#E7E5E4" strokeWidth="1" />
          <path d="M 102 458 Q 340 480 578 458" stroke="#E7E5E4" strokeWidth="1" />
          <path d="M 232 104 Q 214 340 238 576" stroke="#E7E5E4" strokeWidth="1" />
          <path d="M 380 96 Q 392 340 374 584" stroke="#E7E5E4" strokeWidth="1" />
          <path d="M 508 118 Q 524 340 492 562" stroke="#E7E5E4" strokeWidth="1" />

          {/* Stylized Architectural Landmasses: Africa */}
          <path
            d="M 134 214 L 196 196 L 248 214 L 266 254 L 296 312 L 284 366 L 266 436 L 236 516 L 198 524 L 178 468 L 172 394 L 138 348 L 106 312 L 112 256 Z"
            fill="#F2ECE4"
            stroke="#D6C9B8"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Arabian Peninsula */}
          <path
            d="M 272 222 L 326 218 L 368 258 L 352 296 L 304 302 L 282 262 Z"
            fill="#F2ECE4"
            stroke="#D6C9B8"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Indian Subcontinent */}
          <path
            d="M 442 222 L 494 206 L 548 232 L 558 274 L 516 334 L 494 374 L 474 338 L 448 276 Z"
            fill="#EFE7DC"
            stroke="#B08D57"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Dashed Reference Flight/Shipping Corridors */}
          <path
            d="M 244 232 Q 384 180 496 308"
            stroke="#D6D3D1"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          <path
            d="M 224 504 Q 402 454 496 308"
            stroke="#D6D3D1"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />

          {/* Scroll-Controlled Live Route Drawing (Framer Motion pathLength) */}
          <motion.path
            d="M 244 232 Q 384 180 496 308"
            stroke="#F58220"
            strokeWidth="3.2"
            strokeLinecap="round"
            style={{ pathLength: routeEgyptLength }}
          />
          <motion.path
            d="M 224 504 Q 402 454 496 308"
            stroke="#F58220"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.88"
            style={{ pathLength: routeSALength }}
          />

          {/* Origin & Destination Precision Nodes */}
          <circle cx="244" cy="232" r="6" fill="#F58220" />
          <circle cx="244" cy="232" r="12" stroke="#F58220" strokeWidth="1.4" opacity="0.45" />

          <circle cx="224" cy="504" r="6" fill="#F58220" />
          <circle cx="224" cy="504" r="12" stroke="#F58220" strokeWidth="1.4" opacity="0.45" />

          {/* Hyderabad RGIA Destination Hub */}
          <circle cx="496" cy="308" r="7" fill="#15803D" />
          <motion.circle
            cx="496"
            cy="308"
            r="17"
            stroke="#15803D"
            strokeWidth="1.8"
            style={{ scale: hydRingScale, opacity: hydRingOpacity, transformOrigin: '496px 308px' }}
          />

          {/* Clean Unboxed Cartographic Labels */}
          <text x="158" y="218" className="tabular-nums-mono" fill="#141413" fontSize="10.5" fontWeight="600">
            EGYPT
          </text>
          <text x="158" y="232" className="tabular-nums-mono" fill="#78716C" fontSize="9.5">
            Nov–Apr Harvest
          </text>

          <text x="152" y="544" className="tabular-nums-mono" fill="#141413" fontSize="10.5" fontWeight="600">
            SOUTH AFRICA
          </text>
          <text x="152" y="558" className="tabular-nums-mono" fill="#78716C" fontSize="9.5">
            May–Oct Harvest
          </text>

          <text x="514" y="304" className="tabular-nums-mono" fill="#15803D" fontSize="11" fontWeight="700">
            HYDERABAD
          </text>
          <text x="514" y="318" className="tabular-nums-mono" fill="#57534E" fontSize="9.5">
            Airside Terminal · 4°C
          </text>
        </motion.g>

        {/* Moving Cold-Chain Carrier Craft tracking the morphed Valencia payload */}
        <motion.g
          style={{
            x: carrierX,
            y: carrierY,
            rotate: carrierRotate,
            opacity: carrierOpacity,
          }}
        >
          {/* Sleek thermal compass ring framing the traveling orange */}
          <circle cx="0" cy="0" r="32" stroke="#F58220" strokeWidth="1.5" strokeDasharray="5 4" fill="#FFFFFF" fillOpacity="0.55" />
          {/* Minimalist Cargo Jet Silhouette nose ahead of payload */}
          <path
            d="M 28 0 L 42 -4 L 38 0 L 42 4 Z"
            fill="#141413"
          />
          <text
            x="0"
            y="-40"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#141413"
            fontSize="9.5"
            fontWeight="600"
          >
            4.0°C COLD AIR
          </text>
        </motion.g>

        {/* Secondary South Africa Maritime Cold-Chain Node */}
        <motion.g style={{ x: saCarrierX, y: saCarrierY, opacity: saCarrierOpacity }}>
          <circle cx="0" cy="0" r="10" fill="#F58220" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="18" stroke="#F58220" strokeWidth="1.2" opacity="0.5" />
        </motion.g>

        {/* Unboxed Transit Footer Annotation */}
        <motion.g style={{ opacity: labelTransitOpacity }}>
          <text
            x="340"
            y="606"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#141413"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            UNBROKEN 4°C COLD-CHAIN LOGISTICS
          </text>
          <text
            x="340"
            y="624"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#78716C"
            fontSize="10.5"
          >
            Zero Concentrates · Zero Warehouse Ripening · Direct to Terminal Prep
          </text>
        </motion.g>

        {/* =================================================================== */}
        {/* STAGE 3 & 4: KIOSK GLASS ARCHITECTURE & VISIBLE PEEL WASH           */}
        {/* =================================================================== */}
        <motion.g style={{ opacity: kioskFrameOpacity }}>
          {/* Minimalist 6-foot curved glass kiosk silhouette & suspended citrus halo */}
          <path
            d="M 122 598 L 122 178 C 122 118 218 82 340 82 C 462 82 558 118 558 178 L 558 598"
            stroke="#E7E5E4"
            strokeWidth="1.5"
          />
          {/* Suspended glowing citrus halo ring at top of kiosk */}
          <ellipse cx="340" cy="122" rx="96" ry="18" stroke="#B08D57" strokeWidth="2" fill="#FFF9F0" fillOpacity="0.65" />
          <ellipse cx="340" cy="122" rx="82" ry="13" stroke="#F58220" strokeWidth="1.5" opacity="0.85" />
          <line x1="258" y1="122" x2="422" y2="122" stroke="#F58220" strokeWidth="0.9" opacity="0.4" />
          <line x1="340" y1="109" x2="340" y2="135" stroke="#F58220" strokeWidth="0.9" opacity="0.4" />
        </motion.g>

        {/* Visible Hygiene Outer-Peel Water Rinse Rings (0.61 -> 0.72) */}
        <motion.g
          style={{
            opacity: washOpacity,
            scale: washScale,
            transformOrigin: '340px 268px',
          }}
        >
          <circle cx="340" cy="268" r="126" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="10 8" opacity="0.75" />
          <circle cx="340" cy="268" r="148" stroke="#0EA5E9" strokeWidth="1.2" opacity="0.42" />
          <motion.g style={{ y: washDropY }}>
            <path d="M 244 202 C 244 202 252 214 252 219 A 8 8 0 1 1 236 219 C 236 214 244 202 244 202 Z" fill="#38BDF8" opacity="0.7" />
            <path d="M 438 206 C 438 206 445 217 445 221 A 7 7 0 1 1 431 221 C 431 217 438 206 438 206 Z" fill="#38BDF8" opacity="0.7" />
            <path d="M 340 144 C 340 144 346 154 346 158 A 6 6 0 1 1 334 158 C 334 154 340 144 340 144 Z" fill="#0EA5E9" opacity="0.75" />
          </motion.g>
        </motion.g>

        {/* =================================================================== */}
        {/* CONTINUOUS HERO VALENCIA ORANGE (LOCAL CENTER 0,0)                  */}
        {/* =================================================================== */}
        <motion.g
          style={{
            x: heroX,
            y: heroY,
            scale: heroScale,
            rotate: heroRotate,
            opacity: heroOpacity,
          }}
        >
          {/* Soft ambient ground/studio shadow */}
          <ellipse cx="4" cy="112" rx="68" ry="12" fill="#141413" opacity="0.06" />

          {/* Main Valencia Orange Body */}
          <circle cx="0" cy="0" r="102" fill="url(#citraaha-peel-grad)" />

          {/* Specular sunlit dome highlight */}
          <ellipse
            cx="-34"
            cy="-36"
            rx="34"
            ry="20"
            transform="rotate(-28 -34 -36)"
            fill="#FFE9C7"
            opacity="0.45"
          />

          {/* Tactile Citrus Peel Dimples (organic stippling) */}
          <g fill="#B84B00" opacity="0.28">
            <circle cx="-48" cy="14" r="2.2" />
            <circle cx="-32" cy="46" r="1.8" />
            <circle cx="-12" cy="64" r="2.1" />
            <circle cx="24" cy="52" r="2.3" />
            <circle cx="52" cy="24" r="2.0" />
            <circle cx="62" cy="-14" r="1.9" />
            <circle cx="38" cy="-48" r="2.2" />
            <circle cx="10" cy="-22" r="1.7" />
            <circle cx="-18" cy="18" r="2.0" />
            <circle cx="34" cy="12" r="1.8" />
            <circle cx="-58" cy="-18" r="1.9" />
            <circle cx="8" cy="36" r="2.2" />
            <circle cx="48" cy="48" r="1.6" />
          </g>
          <g fill="#FFD599" opacity="0.45">
            <circle cx="-42" cy="-24" r="1.6" />
            <circle cx="-16" cy="-54" r="1.8" />
            <circle cx="16" cy="-64" r="1.5" />
            <circle cx="-64" cy="4" r="1.7" />
            <circle cx="-6" cy="-6" r="1.5" />
          </g>

          {/* Subtle green citrus calyx star at top of orange (fades during transit) */}
          <motion.g style={{ opacity: calyxOpacity }}>
            <path
              d="M 0 -92 L -14 -102 L -4 -98 L 0 -108 L 5 -98 L 15 -102 Z"
              fill="#15803D"
            />
            <circle cx="0" cy="-98" r="5" fill="#166534" />
          </motion.g>
        </motion.g>

        {/* =================================================================== */}
        {/* STAGE 3B: DECONSTRUCTED VALENCIA ANATOMY + COLD-PRESS ROLLERS       */}
        {/* =================================================================== */}

        {/* Inner White Albedo Pith Ring (brief architectural cross-section) */}
        <motion.circle
          cx="340"
          cy="268"
          r="94"
          stroke="#F5EFE6"
          strokeWidth="12"
          fill="none"
          style={{
            opacity: pithOpacity,
            scale: pithScale,
            transformOrigin: '340px 268px',
          }}
        />

        {/* 8 Exploded Citrus Segments centered at (340, 268) */}
        <g transform="translate(340 268)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ExplodedCitrusSegment
              key={angle}
              progress={progress}
              angleDeg={angle}
              index={i}
            />
          ))}
        </g>

        {/* Left Outer Valencia Peel Hemisphere */}
        <motion.g
          style={{
            x: leftPeelX,
            y: leftPeelY,
            rotate: leftPeelRotate,
            opacity: peelShellOpacity,
          }}
        >
          {/* Outer orange rind arc */}
          <path
            d="M -2 -96 A 96 96 0 0 0 -2 96 L -2 80 A 80 80 0 0 1 -2 -80 Z"
            fill="url(#citraaha-peel-grad)"
          />
          {/* Inner cream pith membrane */}
          <path
            d="M -2 -82 A 82 82 0 0 0 -2 82 L -2 72 A 72 72 0 0 1 -2 -72 Z"
            fill="#FFF7EB"
          />
        </motion.g>

        {/* Right Outer Valencia Peel Hemisphere */}
        <motion.g
          style={{
            x: rightPeelX,
            y: rightPeelY,
            rotate: rightPeelRotate,
            opacity: peelShellOpacity,
          }}
        >
          {/* Outer orange rind arc */}
          <path
            d="M 2 -96 A 96 96 0 0 1 2 96 L 2 80 A 80 80 0 0 0 2 -80 Z"
            fill="url(#citraaha-peel-grad)"
          />
          {/* Inner cream pith membrane */}
          <path
            d="M 2 -82 A 82 82 0 0 1 2 82 L 2 72 A 72 72 0 0 0 2 -72 Z"
            fill="#FFF7EB"
          />
        </motion.g>

        {/* Commercial Cold-Press Extraction Rollers (Left & Right) */}
        <motion.g
          style={{
            x: rollerLeftX,
            y: 286,
            rotate: rollerLeftRotate,
            opacity: rollerOpacity,
          }}
        >
          <circle cx="0" cy="0" r="46" fill="url(#citraaha-steel-grad)" stroke="#78716C" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="34" stroke="#B08D57" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="0" cy="0" r="14" fill="#FAF8F5" stroke="#78716C" strokeWidth="1.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-46"
              x2="0"
              y2="-36"
              stroke="#57534E"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </motion.g>

        <motion.g
          style={{
            x: rollerRightX,
            y: 286,
            rotate: rollerRightRotate,
            opacity: rollerOpacity,
          }}
        >
          <circle cx="0" cy="0" r="46" fill="url(#citraaha-steel-grad)" stroke="#78716C" strokeWidth="1.6" />
          <circle cx="0" cy="0" r="34" stroke="#B08D57" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="0" cy="0" r="14" fill="#FAF8F5" stroke="#78716C" strokeWidth="1.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-46"
              x2="0"
              y2="-36"
              stroke="#57534E"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </motion.g>

        {/* Unboxed Deconstruction Technical Annotation */}
        <motion.g style={{ opacity: labelDeconstructOpacity }}>
          <text
            x="340"
            y="168"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#141413"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            COLD-PRESS EXTRACTION · ZERO BITTER PEEL OIL
          </text>
        </motion.g>

        {/* =================================================================== */}
        {/* STAGE 4: LIVE EXTRACTION STREAM & CRYSTAL GLASS PURE POUR           */}
        {/* =================================================================== */}

        {/* Golden Cold-Pressed Juice Stream (drawn via Framer Motion pathLength) */}
        <motion.g style={{ opacity: streamOpacity }}>
          <motion.path
            d="M 340 310 L 340 538"
            stroke="url(#citraaha-juice-grad)"
            strokeWidth="12"
            strokeLinecap="round"
            style={{ pathLength: streamLength }}
          />
          <motion.path
            d="M 337 314 L 337 534"
            stroke="#FFD699"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
            style={{ pathLength: streamLength }}
          />
        </motion.g>

        {/* Cascading Golden Droplets Scrubbed with Scroll */}
        <motion.g style={{ opacity: dropOpacity }}>
          <motion.path
            d="M 326 0 C 326 0 331 9 331 13 A 5 5 0 1 1 321 13 C 321 9 326 0 326 0 Z"
            fill="#F58220"
            style={{ y: drop1Y }}
          />
          <motion.path
            d="M 355 0 C 355 0 359 8 359 11 A 4 4 0 1 1 351 11 C 351 8 355 0 355 0 Z"
            fill="#FF9F38"
            style={{ y: drop2Y }}
          />
        </motion.g>

        {/* Sleek Crystal Airport Glass + Rising Juice Column */}
        <motion.g style={{ opacity: glassOpacity, y: glassY }}>
          {/* Champagne Brass Base Coaster */}
          <ellipse cx="340" cy="590" rx="68" ry="10" fill="#FAF8F5" stroke="#B08D57" strokeWidth="1.6" />

          {/* Rising Cold-Pressed Valencia Juice clipped to interior glass profile */}
          <g clipPath="url(#citraaha-glass-clip)">
            <motion.rect
              x="276"
              width="128"
              height="190"
              fill="url(#citraaha-juice-grad)"
              style={{ y: juiceFillY }}
            />
            {/* Liquid Top Surface Meniscus */}
            <motion.ellipse
              cx="340"
              rx="60"
              ry="7.5"
              fill="#FFBD66"
              style={{ cy: juiceFillY, opacity: meniscusOpacity }}
            />
            {/* Suspended Hydrated Chia & Fiber Seeds (fade in during final pour) */}
            <motion.g style={{ opacity: garnishOpacity }} fill="#5C3A1B" opacity="0.55">
              <ellipse cx="316" cy="482" rx="2.4" ry="1.5" transform="rotate(20 316 482)" />
              <ellipse cx="358" cy="496" rx="2.2" ry="1.4" transform="rotate(-18 358 496)" />
              <ellipse cx="332" cy="518" rx="2.5" ry="1.5" transform="rotate(12 332 518)" />
              <ellipse cx="364" cy="534" rx="2.1" ry="1.4" transform="rotate(-24 364 534)" />
              <ellipse cx="320" cy="548" rx="2.3" ry="1.5" transform="rotate(8 320 548)" />
              <ellipse cx="346" cy="466" rx="2.0" ry="1.3" transform="rotate(-10 346 466)" />
            </motion.g>
          </g>

          {/* Crystal Glass Outer Silhouette & Specular Highlights */}
          <path
            d="M 278 408 L 402 408 L 389 576 C 388 583 382 588 375 588 L 305 588 C 298 588 292 583 291 576 Z"
            fill="url(#citraaha-glass-sheen)"
            stroke="#A8A29E"
            strokeWidth="1.8"
          />
          {/* Crystal Rim Ellipse */}
          <ellipse cx="340" cy="408" rx="62" ry="7.5" fill="#FFFFFF" fillOpacity="0.4" stroke="#B08D57" strokeWidth="1.5" />
          {/* Left Vertical Glass Specular Streak */}
          <path d="M 294 426 L 304 568" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
          {/* Subtle Etched Citraaha ";:" Mark on Crystal Tumbler */}
          <text
            x="340"
            y="562"
            textAnchor="middle"
            className="font-display"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="700"
            opacity="0.88"
          >
            ;:
          </text>

          {/* Fresh Mint Garnish Settling onto Rim */}
          <motion.g
            style={{
              opacity: garnishOpacity,
              y: garnishY,
              rotate: garnishRotate,
              transformOrigin: '382px 412px',
            }}
          >
            <g transform="translate(378 412) rotate(-42)">
              <path d="M 0 0 C 16 -16 42 -16 58 0 C 42 16 16 16 0 0 Z" fill="url(#citraaha-leaf-grad)" />
              <path d="M 4 0 Q 28 0 52 0" stroke="#86EFAC" strokeWidth="1.1" opacity="0.6" />
            </g>
            <g transform="translate(374 414) rotate(-84)">
              <path d="M 0 0 C 12 -12 32 -12 44 0 C 32 12 12 12 0 0 Z" fill="#166534" />
              <path d="M 3 0 Q 22 0 38 0" stroke="#86EFAC" strokeWidth="1" opacity="0.55" />
            </g>
          </motion.g>
        </motion.g>

        {/* Final Pour Unboxed Architectural Caption */}
        <motion.g style={{ opacity: labelPourOpacity }}>
          <text
            x="340"
            y="622"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#141413"
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            ;: 100% COLD-PRESSED IN 30 SECONDS
          </text>
          <text
            x="340"
            y="640"
            textAnchor="middle"
            className="tabular-nums-mono"
            fill="#15803D"
            fontSize="10.5"
            fontWeight="500"
          >
            Zero Concentrates · Fiber-Balanced with Almonds, Chia &amp; Ginger
          </text>
        </motion.g>
      </svg>
    </motion.div>
  );
}
