import React from 'react';

interface CitraahaLogoProps {
  className?: string;
  height?: number;
}

/**
 * Official Citraaha: inline SVG logo lockup matching the attached brand asset
 * (vibrant tangerine droplet emblem + geometric "Citraaha:" wordmark).
 */
export function CitraahaLogo({ className = '', height = 30 }: CitraahaLogoProps) {
  return (
    <svg
      viewBox="0 0 420 96"
      preserveAspectRatio="xMidYMid meet"
      height={height}
      className={`w-auto shrink-0 ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Citraaha: Official Logo"
    >
      <g fill="#F58220">
        {/* Left Vibrant Tangerine Droplet Emblem */}
        <path d="M40 6 L12 45 C17 44.5 22 47.5 24 52 L40 29 L56 52 C58 47.5 63 44.5 68 45 L40 6 Z" />
        <path d="M10 49 C5.5 57 4 65 6 73 C10 86 24 93 40 93 C56 93 70 86 74 73 C76 65 74.5 57 70 49 C65 48.5 61 51.5 59.5 56 C61 61 61 66 59.5 70 C56.5 77 49 81 40 81 C31 81 23.5 77 20.5 70 C19 66 19 61 20.5 56 C19 51.5 15 48.5 10 49 Z" />
        <circle cx="40" cy="54" r="4.5" />
        <circle cx="40" cy="69" r="4.5" />
        {/* Rounded Geometric Wordmark "Citraaha:" */}
        <path d="M128 30 C112 28 99 39 99 56 C99 73 112 84 128 82 L127 69 C118 70 112 64 112 56 C112 48 118 42 127 43 L128 30 Z" />
        <circle cx="142" cy="37" r="6" />
        <rect x="136" y="47" width="12" height="34" rx="2.5" />
        <path d="M161 31 L173 31 L173 44 L181 44 L181 54 L173 54 L173 67 C173 70 175 71 179 71 L181 71 L181 81 C176 82 170 82 166 79 C162 76 161 71 161 65 L161 54 L155 54 L155 44 L161 44 Z" />
        <path d="M189 45 L200 45 L200 51 C203 46 208 44 214 45 L212 57 C206 56 201 58 201 65 L201 81 L189 81 Z" />
        <path d="M238 44 C231 44 225 45 220 47 L222 57 C227 55 232 54 237 54 C242 54 244 56 244 59 L234 60 C223 61 218 66 218 73 C218 79 223 83 231 83 C237 83 241 81 244 77 L244 81 L256 81 L256 60 C256 49 249 44 238 44 Z M244 69 C242 72 239 74 235 74 C231 74 229 72 229 70 C229 68 231 66 236 66 L244 65 Z" />
        <path d="M284 44 C277 44 271 45 266 47 L268 57 C273 55 278 54 283 54 C288 54 290 56 290 59 L280 60 C269 61 264 66 264 73 C264 79 269 83 277 83 C283 83 287 81 290 77 L290 81 L302 81 L302 60 C302 49 295 44 284 44 Z M290 69 C288 72 285 74 281 74 C277 74 275 72 275 70 C275 68 277 66 282 66 L290 65 Z" />
        <path d="M312 29 L324 29 L324 49 C327 46 331 44 336 44 C344 44 349 49 349 59 L349 81 L337 81 L337 61 C337 57 335 55 331 55 C327 55 324 57 324 62 L324 81 L312 81 Z" />
        <path d="M379 44 C372 44 366 45 361 47 L363 57 C368 55 373 54 378 54 C383 54 385 56 385 59 L375 60 C364 61 359 66 359 73 C359 79 364 83 372 83 C378 83 382 81 385 77 L385 81 L397 81 L397 60 C397 49 390 44 379 44 Z M385 69 C383 72 380 74 376 74 C372 74 370 72 370 70 C370 68 372 66 377 66 L385 65 Z" />
        <circle cx="411" cy="54" r="4.3" />
        <circle cx="411" cy="69" r="4.3" />
      </g>
    </svg>
  );
}

/**
 * Vertical bottom-to-top lowercase "citraaha:" geometric wordmark for frosted cup packaging,
 * shaded with soft directional studio lighting to emulate cured white screen-print ink.
 */
export function CitraahaVerticalWordmark({ className = '' }: { className?: string }) {
  const gradientId = React.useId();

  return (
    <svg
      viewBox="0 0 60 324"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="29"
          x2="0"
          y2="83"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="76%" stopColor="#FFF9F2" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFF3E6" stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`} transform="translate(-26, 420) rotate(-90)">
        {/* Lowercase geometric "c" matched to Citraaha x-height & stroke weight */}
        <path d="M130 47 C125 45 120 44 115 45 C107 47 102 54 102 63.5 C102 73 107 80 115 82 C120 83 125 82 130 80 L128 70 C125 71.5 122 72 119 72 C115 72 113 68.5 113 63.5 C113 58.5 115 55 119 55 C122 55 125 55.5 128 57 Z" />
        {/* "i" */}
        <circle cx="142" cy="37" r="6" />
        <rect x="136" y="47" width="12" height="34" rx="2.5" />
        {/* "t" */}
        <path d="M161 31 L173 31 L173 44 L181 44 L181 54 L173 54 L173 67 C173 70 175 71 179 71 L181 71 L181 81 C176 82 170 82 166 79 C162 76 161 71 161 65 L161 54 L155 54 L155 44 L161 44 Z" />
        {/* "r" */}
        <path d="M189 45 L200 45 L200 51 C203 46 208 44 214 45 L212 57 C206 56 201 58 201 65 L201 81 L189 81 Z" />
        {/* "a" */}
        <path d="M238 44 C231 44 225 45 220 47 L222 57 C227 55 232 54 237 54 C242 54 244 56 244 59 L234 60 C223 61 218 66 218 73 C218 79 223 83 231 83 C237 83 241 81 244 77 L244 81 L256 81 L256 60 C256 49 249 44 238 44 Z M244 69 C242 72 239 74 235 74 C231 74 229 72 229 70 C229 68 231 66 236 66 L244 65 Z" />
        {/* "a" */}
        <path d="M284 44 C277 44 271 45 266 47 L268 57 C273 55 278 54 283 54 C288 54 290 56 290 59 L280 60 C269 61 264 66 264 73 C264 79 269 83 277 83 C283 83 287 81 290 77 L290 81 L302 81 L302 60 C302 49 295 44 284 44 Z M290 69 C288 72 285 74 281 74 C277 74 275 72 275 70 C275 68 277 66 282 66 L290 65 Z" />
        {/* "h" */}
        <path d="M312 29 L324 29 L324 49 C327 46 331 44 336 44 C344 44 349 49 349 59 L349 81 L337 81 L337 61 C337 57 335 55 331 55 C327 55 324 57 324 62 L324 81 L312 81 Z" />
        {/* "a" */}
        <path d="M379 44 C372 44 366 45 361 47 L363 57 C368 55 373 54 378 54 C383 54 385 56 385 59 L375 60 C364 61 359 66 359 73 C359 79 364 83 372 83 C378 83 382 81 385 77 L385 81 L397 81 L397 60 C397 49 390 44 379 44 Z M385 69 C383 72 380 74 376 74 C372 74 370 72 370 70 C370 68 372 66 377 66 L385 65 Z" />
        {/* ":" */}
        <circle cx="411" cy="54" r="4.3" />
        <circle cx="411" cy="69" r="4.3" />
      </g>
    </svg>
  );
}

/**
 * Minimalist ";:" typographic pause-to-refresh motif
 */
export function PauseMotif({ className = '' }: { className?: string }) {
  return (
    <span
      className={`font-mono font-semibold tracking-tight text-[#F58220] select-none ${className}`}
      aria-label="Semicolon and colon pause-to-refresh motif"
    >
      ;:
    </span>
  );
}
