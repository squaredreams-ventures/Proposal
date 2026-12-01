import React from 'react';
import { motion } from 'motion/react';
import { BRAND_PILLARS } from '../data/citraahaData';

export function OriginSection() {
  return (
    <section
      id="story"
      className="py-16 sm:py-24 bg-milky-mesh border-t border-[#E7E5E4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-14">
        {/* Compact Two-Column Mission & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 pb-12 border-b border-[#E7E5E4]"
        >
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#F58220]">Our Mission</p>
            <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141413] leading-snug">
              Serve the cleanest cold-pressed Valencia orange juice on the spot—washed in full view and pressed live in 30 seconds by people who genuinely care for your health.
            </h2>
          </div>

          <div className="md:border-l md:border-[#E7E5E4] md:pl-14 space-y-2.5">
            <p className="text-xs font-semibold text-[#15803D]">Our Vision</p>
            <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#141413] leading-snug">
              A world where real, radically transparent nutrition—delivered with human warmth rather than cold automation—is the effortless choice at every airport gate.
            </h2>
          </div>
        </motion.div>

        {/* Four Core Brand Pillars with Editorial Photography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {BRAND_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="group rounded-2xl overflow-hidden bg-white/92 border border-[#E7E5E4] flex flex-col transition-shadow duration-300 hover:shadow-[0_12px_26px_-14px_rgba(20,20,19,0.14)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#FFF4EA] via-[#FAF8F5] to-[#ECFDF3] border-b border-[#E7E5E4] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="text-center px-4 select-none pointer-events-none"
                >
                  <span className="tabular-nums-mono text-xs font-semibold text-[#F58220] block">
                    {pillar.number}
                  </span>
                  <span className="font-display text-sm font-semibold text-[#141413]">
                    {pillar.title}
                  </span>
                </div>
                <img
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="tabular-nums-mono text-xs font-semibold text-[#F58220]">
                  {pillar.number}.
                </span>
                <h3 className="font-display text-lg font-bold text-[#141413] mt-1.5 mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{pillar.summary}</p>
              </div>
            </article>
          ))}
        </motion.div>

        {/* Core Principle: Human-Centric Health Care, Not Robotic Vending */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-white/88 border border-[#E7E5E4] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#15803D]">
              Core Principle · Human-Centric Care, Not Robotic Vending
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141413] leading-snug">
              We care deeply for your health—and nourishment should never feel robotic.
            </h3>
            <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
              Airports are crowded with emotionless vending robots dispensing packaged drinks
              without care. We are socially responsible for meaningful employment and
              inclusivity—deliberately building Citraaha around real people who wash, cold-press,
              and hand you pure citrus nutrition eye-to-eye with genuine warmth and pride.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0 border-t md:border-t-0 md:border-l border-[#E7E5E4] pt-4 md:pt-0 md:pl-6">
            <div>
              <p className="tabular-nums-mono text-2xl font-bold text-[#F58220]">100%</p>
              <p className="text-xs text-[#57534E]">Human-served</p>
            </div>
            <div>
              <p className="tabular-nums-mono text-2xl font-bold text-[#15803D]">Zero</p>
              <p className="text-xs text-[#57534E]">Robotic vending</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
