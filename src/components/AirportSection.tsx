import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Pencil, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import {
  DEFAULT_PITCH_STATE,
  EditableMetric,
  FounderProfile,
  PitchDeckState,
  loadPitchState,
  resetPitchState,
  savePitchState,
} from '../data/citraahaData';
import { CitraahaLogo } from './CitraahaLogo';
import KIOSK_IMAGE_URL from '../assets/images/citraaha_kiosk_concept_1795967776106.jpg';

export function AirportSection() {
  const [pitchState, setPitchState] = useState<PitchDeckState>(() => loadPitchState());
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [savedToast, setSavedToast] = useState<string>('');
  const [imageError, setImageError] = useState<boolean>(false);

  useEffect(() => {
    savePitchState(pitchState);
  }, [pitchState]);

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
      founderProfile: {
        ...prev.founderProfile,
        [field]: value,
      },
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

  return (
    <section
      id="airports"
      className="py-16 sm:py-24 bg-milky-mesh-alt border-t border-[#E7E5E4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Header + Live Pitch Edit Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#57534E] mb-2">
              <span className="tabular-nums-mono text-[#F58220] font-semibold">04.</span>
              <span>For Airports · Architecture &amp; Leadership</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#141413]">
              Built for Concourse Sightlines &amp; Rapid Turnaround
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
            {savedToast && (
              <span className="text-xs font-medium text-[#15803D] mr-1">{savedToast}</span>
            )}
            <button
              type="button"
              onClick={handleToggleEdit}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#57534E] bg-white border border-[#E7E5E4] hover:border-[#141413] hover:text-[#141413] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            )}
          </div>
        </div>

        {/* Signature Walk-In + 6 ft Rising Glass Kiosk Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-white border border-[#E7E5E4] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-8 relative min-h-[250px] sm:min-h-[350px] bg-[#F4F0E8]">
              {!imageError ? (
                <img
                  src={KIOSK_IMAGE_URL}
                  alt="Citraaha airport island kiosk featuring an open walk-in customer side, an opposite curved clear glass wall rising sculpturally to 6 feet, warm oak platform, twin commercial Valencia orange juicers, and suspended citrus-slice halo chandelier"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <CitraahaLogo height={34} />
                  <p className="mt-2 text-xs text-[#57534E]">
                    Walk-In Open Glass Airport Kiosk Concept
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-[#E7E5E4]">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#F58220]">80 sq ft Concourse Island</p>
                <h3 className="font-display text-2xl font-bold text-[#141413] leading-snug">
                  Open to enter. Rising 6 ft to stand out.
                </h3>
              </div>

              <div className="space-y-3.5 pt-4 border-t border-[#E7E5E4] text-sm">
                <div>
                  <p className="font-semibold text-[#141413]">Open Walk-In Customer Side</p>
                  <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                    Barrier-free oak deck lets travelers with rollaboard luggage walk straight up.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#141413]">6 ft Rising Curved Glass</p>
                  <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                    Opposite flank sweeps up to 6 feet in clear tempered glass and brass rail—100% visibility.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#141413]">Suspended Citrus Halo</p>
                  <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">
                    Warm illuminated citrus-wheel canopy acts as a natural concourse landmark.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Editable Terminal Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pitchState.editableMetrics.map((metric) => (
            <div
              key={metric.id}
              className={`rounded-2xl p-6 border transition-colors ${
                isEditing ? 'bg-[#FFFDF9] border-[#F58220]' : 'bg-white border-[#E7E5E4]'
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

        {/* Founder Profile Spotlight — Srinivas Majji */}
        <div
          id="founder"
          className={`rounded-2xl border p-6 sm:p-8 transition-colors scroll-mt-24 ${
            isEditing ? 'bg-[#FFFDF9] border-[#F58220]' : 'bg-white border-[#E7E5E4]'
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
                  <blockquote className="font-display text-lg font-semibold text-[#141413] leading-snug">
                    &ldquo;{pitchState.founderProfile.conviction}&rdquo;
                  </blockquote>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
