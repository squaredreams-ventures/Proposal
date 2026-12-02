import React from 'react';
import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { CitraahaLogo } from './CitraahaLogo';

const YOUTUBE_EMBED_URL =
  'https://www.youtube-nocookie.com/embed/mSHQkou_0_E?rel=0&modestbranding=1';
const YOUTUBE_WATCH_URL = 'https://www.youtube.com/watch?v=mSHQkou_0_E';

export function VideoDemoAndThankYouSection() {
  return (
    <>
      {/* ================================================================= */}
      {/* CLOSING VIDEO REFERENCE: FRESH JUICE KIOSK THEATER DEMO           */}
      {/* ================================================================= */}
      <section
        id="pres-video-demo"
        className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-[#E7E5E4]"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-5"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#F58220]">
                <span>Video Reference</span>
                <span aria-hidden="true" className="text-[#D6D3D1]">
                  ·
                </span>
                <span className="text-[#57534E]">Live Kiosk Experience</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413] text-balance">
                Fresh Juice Kiosk Theater Demo
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-[#57534E] max-w-md lg:text-right leading-relaxed">
              Experience live citrus extraction in motion—clear glass transparency, rapid pours,
              and effortless impulse pull in high-footfall environments.
            </p>
          </motion.div>

          {/* Responsive 16:9 Embedded Player + Direct YouTube Fallback Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-[#E7E5E4] bg-[#FAF8F5] shadow-[0_14px_40px_-24px_rgba(20,20,19,0.14)]"
          >
            <div className="relative w-full aspect-video bg-[#141413]">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title="Fresh Juice Kiosk Theater Demo"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>

            <div className="px-5 py-3.5 sm:px-6 sm:py-4 bg-white border-t border-[#E7E5E4] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#57534E]">
                Fresh Juice Kiosk Theater Demo{' '}
                <span aria-hidden="true" className="mx-1 text-[#D6D3D1]">
                  ·
                </span>{' '}
                Reference Video
              </p>

              <a
                href={YOUTUBE_WATCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#141413] hover:text-[#F58220] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58220] rounded-sm"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* TYPOGRAPHIC FINALE: THANK YOU + CITRAAHA LOGO ONLY                */}
      {/* ================================================================= */}
      <section
        id="pres-thank-you"
        className="py-24 sm:py-32 lg:py-36 bg-milky-mesh border-t border-[#E7E5E4]"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center"
        >
          <h2 className="font-display font-bold tracking-[-0.03em] text-[#141413] leading-[1.04] text-[clamp(2.75rem,6.5vw,5rem)] text-balance">
            Thank you.
          </h2>

          <p className="font-display text-xl sm:text-2xl md:text-[28px] font-medium tracking-[-0.015em] text-[#57534E] mt-4 sm:mt-5 text-balance">
            Looking forward to collaborate.
          </p>

          <div className="w-12 h-px bg-[#D6D3D1] my-9 sm:my-10" aria-hidden="true" />

          <CitraahaLogo height={36} />
        </motion.div>
      </section>
    </>
  );
}
