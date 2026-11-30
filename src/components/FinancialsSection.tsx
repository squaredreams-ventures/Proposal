import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPARISON_ROWS,
  DEMAND_FUNNEL,
  FINANCIAL_CONSTANTS,
  TERMINAL_CONFIGS,
  TerminalKey,
  formatINR,
} from '../data/citraahaData';

interface FinancialsSectionProps {
  terminal: TerminalKey;
  onTerminalChange: (key: TerminalKey) => void;
}

export function FinancialsSection({ terminal, onTerminalChange }: FinancialsSectionProps) {
  const [dailyCups, setDailyCups] = useState<number>(90);

  const term = TERMINAL_CONFIGS[terminal];
  const avgCM = term.avgPrice - FINANCIAL_CONSTANTS.weightedVarCost;
  const breakEven = FINANCIAL_CONSTANTS.dailyFixed / avgCM;

  const dailyRev = dailyCups * term.avgPrice;
  const monthlyRev = dailyRev * 30;
  const monthlyProfit = dailyCups * avgCM * 30 - FINANCIAL_CONSTANTS.monthlyFixed;
  const paybackMonths = monthlyProfit > 0 ? FINANCIAL_CONSTANTS.capex / monthlyProfit : null;

  return (
    <section
      id="financials"
      className="py-16 sm:py-24 bg-milky-mesh border-t border-[#E7E5E4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
        {/* 1. Departure-Gate Competitive Advantage Table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#57534E] mb-2">
                <span className="tabular-nums-mono text-[#F58220] font-semibold">03.</span>
                <span>Competitive Advantage &amp; Demand</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
                Why Citraaha: Wins at Departure Gates
              </h2>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E7E5E4] bg-white">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E7E5E4] bg-[#FAF8F5] text-xs font-semibold text-[#57534E]">
                  <th className="py-3.5 px-5">Criterion</th>
                  <th className="py-3.5 px-5 text-[#F58220]">Citraaha: Live Kiosk</th>
                  <th className="py-3.5 px-5">Packaged Juices</th>
                  <th className="py-3.5 px-5">Airport Cafés</th>
                  <th className="py-3.5 px-5">Airport Lounges</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E5E4] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-4 px-5 font-semibold text-[#141413]">{row.criterion}</td>
                    <td
                      className={`py-4 px-5 font-semibold ${
                        row.isPriceRow
                          ? 'tabular-nums-mono text-[#F58220]'
                          : 'text-[#15803D]'
                      }`}
                    >
                      {row.isPriceRow
                        ? `${formatINR(term.prices[0])}–${formatINR(term.prices[2])}`
                        : row.citraaha}
                    </td>
                    <td className="py-4 px-5 text-[#57534E] tabular-nums-mono">{row.packaged}</td>
                    <td className="py-4 px-5 text-[#57534E] tabular-nums-mono">{row.cafes}</td>
                    <td className="py-4 px-5 text-[#57534E] tabular-nums-mono">{row.lounges}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* 2. Compact 4-Step Departure-Gate Demand Funnel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-white/85 border border-[#E7E5E4] p-6 sm:p-8"
        >
          <p className="text-xs font-semibold text-[#57534E] mb-6">
            Departure-Gate Demand Model · From Pier Footfall to Daily Cups
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E7E5E4]">
            {DEMAND_FUNNEL.map((item, idx) => (
              <div
                key={item.step}
                className={
                  idx === 0
                    ? 'lg:pr-6'
                    : idx === DEMAND_FUNNEL.length - 1
                    ? 'lg:pl-6'
                    : 'lg:px-6'
                }
              >
                <span className="text-xs font-medium text-[#78716C]">{item.step}</span>
                <p
                  className={`tabular-nums-mono text-3xl sm:text-4xl font-bold mt-1.5 mb-1 ${
                    item.accent === 'orange'
                      ? 'text-[#F58220]'
                      : item.accent === 'mint'
                      ? 'text-[#15803D]'
                      : 'text-[#141413]'
                  }`}
                >
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-[#57534E] leading-snug">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3. Definitive Financial Model & Live Daily Volume Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-[#F58220] mb-1.5">
                Unit Economics &amp; Payback Simulator
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
                Definitive Financial Model
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] mt-1.5 tabular-nums-mono">
                {term.label} Mix: {formatINR(term.prices[0])} (55%) · {formatINR(term.prices[1])} (27.5%) ·{' '}
                {formatINR(term.prices[2])} (17.5%)
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
              <div
                className="inline-flex items-center p-1 rounded-lg bg-[#FAF8F5] border border-[#E7E5E4]"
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

          {/* 5-Column Unit Economics Baseline Strip */}
          <div className="py-5 border-y border-[#E7E5E4] grid grid-cols-2 lg:grid-cols-5 gap-6">
            <div>
              <p className="text-xs text-[#78716C] mb-1">Weighted Avg Price</p>
              <p className="tabular-nums-mono text-2xl font-bold text-[#F58220]">
                {formatINR(term.avgPrice)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#78716C] mb-1">Avg Variable Cost</p>
              <p className="tabular-nums-mono text-2xl font-bold text-[#141413]">₹113</p>
            </div>
            <div>
              <p className="text-xs text-[#78716C] mb-1">Avg Contribution</p>
              <p className="tabular-nums-mono text-2xl font-bold text-[#15803D]">
                {formatINR(avgCM)} <span className="text-xs font-normal text-[#78716C]">/ cup</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#78716C] mb-1">Break-Even Volume</p>
              <p className="tabular-nums-mono text-2xl font-bold text-[#141413]">
                {breakEven.toFixed(1)}{' '}
                <span className="text-xs font-normal text-[#78716C]">cups/day</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#78716C] mb-1">Estimated CapEx</p>
              <p className="tabular-nums-mono text-2xl font-bold text-[#141413]">₹15,00,000</p>
            </div>
          </div>

          {/* Live Daily Volume Simulator */}
          <div className="rounded-2xl bg-white/88 border border-[#E7E5E4] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141413]">
                  Live Daily Volume Simulator
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">
                  Stress-test monthly profit and ₹15,00,000 CapEx payback against ₹2,73,000/mo fixed overhead.
                </p>
              </div>
              <div className="px-4 py-2 rounded-lg bg-white border border-[#E7E5E4] shrink-0">
                <span className="text-xs text-[#78716C] mr-2">Simulated Volume</span>
                <span className="tabular-nums-mono text-2xl font-bold text-[#F58220]">
                  {dailyCups}
                </span>
                <span className="text-xs text-[#57534E] ml-1">cups/day</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-medium text-[#78716C] mb-2 tabular-nums-mono">
                <span>45/day</span>
                <span>60/day</span>
                <span>90/day</span>
                <span>108/day</span>
                <span>150/day</span>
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

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              <div>
                <p className="text-xs text-[#78716C] mb-1">Daily Revenue</p>
                <p className="tabular-nums-mono text-2xl font-bold text-[#141413]">
                  {formatINR(dailyRev)}
                </p>
              </div>
              <div className="lg:border-l lg:border-[#E7E5E4] lg:pl-6">
                <p className="text-xs text-[#78716C] mb-1">Monthly Revenue (30d)</p>
                <p className="tabular-nums-mono text-2xl font-bold text-[#141413]">
                  {formatINR(monthlyRev)}
                </p>
              </div>
              <div className="lg:border-l lg:border-[#E7E5E4] lg:pl-6">
                <p className="text-xs text-[#78716C] mb-1">Monthly Operating Profit</p>
                <p
                  className={`tabular-nums-mono text-2xl font-bold ${
                    monthlyProfit >= 0 ? 'text-[#15803D]' : 'text-red-600'
                  }`}
                >
                  {formatINR(monthlyProfit)}
                </p>
              </div>
              <div className="lg:border-l lg:border-[#E7E5E4] lg:pl-6">
                <p className="text-xs text-[#78716C] mb-1">CapEx Payback (₹15L)</p>
                <p className="tabular-nums-mono text-2xl font-bold text-[#F58220]">
                  {paybackMonths !== null ? `${paybackMonths.toFixed(1)} mos` : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          {/* Scenario Comparison Table + Fixed Cost Baseline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <h3 className="font-display text-xl font-bold text-[#141413] mb-4">
                Scenario Comparison{' '}
                <span className="text-sm font-normal text-[#F58220] ml-1">({term.label})</span>
              </h3>
              <div className="overflow-x-auto rounded-xl border border-[#E7E5E4]">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-[#E7E5E4] bg-[#FAF8F5] text-xs font-semibold text-[#57534E]">
                      <th className="py-3 px-4">Scenario</th>
                      <th className="py-3 px-4 text-right">Daily Rev</th>
                      <th className="py-3 px-4 text-right">Monthly Rev</th>
                      <th className="py-3 px-4 text-right">Monthly Profit</th>
                      <th className="py-3 px-4 text-right">Payback</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E5E4] text-sm tabular-nums-mono">
                    {FINANCIAL_CONSTANTS.scenarios.map((row) => {
                      const dRev = row.cups * term.avgPrice;
                      const mRev = dRev * 30;
                      const mProfit = row.cups * avgCM * 30 - FINANCIAL_CONSTANTS.monthlyFixed;
                      const pb =
                        mProfit > 0 ? `${(FINANCIAL_CONSTANTS.capex / mProfit).toFixed(1)} mos` : 'N/A';

                      return (
                        <tr
                          key={row.name}
                          className={row.highlight ? 'bg-[#FFF7EE]' : 'bg-white'}
                        >
                          <td className="py-3.5 px-4 font-sans font-semibold text-[#141413]">
                            {row.name}{' '}
                            <span
                              className={`text-xs font-normal ${
                                row.highlight ? 'text-[#D96B0C]' : 'text-[#78716C]'
                              }`}
                            >
                              ({row.cups}/day)
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right text-[#57534E]">
                            {formatINR(dRev)}
                          </td>
                          <td className="py-3.5 px-4 text-right text-[#141413]">
                            {formatINR(mRev)}
                          </td>
                          <td className="py-3.5 px-4 text-right font-semibold text-[#15803D]">
                            {formatINR(mProfit)}
                          </td>
                          <td className="py-3.5 px-4 text-right font-semibold text-[#F58220]">
                            {pb}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-xl bg-white/88 border border-[#E7E5E4] p-6">
              <h3 className="font-display text-lg font-bold text-[#141413] mb-4">
                Fixed Cost Baseline
              </h3>
              <dl className="space-y-3 text-sm">
                {FINANCIAL_CONSTANTS.fixedBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between gap-3 pb-2.5 border-b border-[#E7E5E4]"
                  >
                    <dt className="text-[#57534E]">{item.label}</dt>
                    <dd className="tabular-nums-mono font-semibold text-[#141413] shrink-0">
                      {formatINR(item.amount)}
                    </dd>
                  </div>
                ))}
                <div className="flex justify-between pt-1">
                  <dt className="font-bold text-[#D96B0C]">Total Monthly Fixed</dt>
                  <dd className="tabular-nums-mono font-bold text-[#D96B0C]">
                    {formatINR(FINANCIAL_CONSTANTS.monthlyFixed)}
                  </dd>
                </div>
                <div className="flex justify-between text-xs text-[#78716C] pt-1">
                  <dt>Daily Fixed (30-day)</dt>
                  <dd className="tabular-nums-mono font-semibold text-[#141413]">₹9,100 / day</dd>
                </div>
                <div className="flex justify-between text-xs text-[#78716C]">
                  <dt>Startup CapEx</dt>
                  <dd className="tabular-nums-mono font-semibold text-[#141413]">₹15,00,000</dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
