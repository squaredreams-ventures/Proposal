import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { TerminalKey } from './data/citraahaData';
import { Navbar } from './components/Navbar';
import { OrangeOdysseySection } from './components/OrangeOdysseySection';
import { OriginSection } from './components/OriginSection';
import { MenuSection } from './components/MenuSection';
import { FinancialsSection } from './components/FinancialsSection';
import { AirportSection } from './components/AirportSection';
import { PartnershipFooter } from './components/PartnershipFooter';
import { PresentationView } from './components/PresentationView';
import { VersionSwitcher, ViewMode } from './components/VersionSwitcher';

export default function App() {
  const [terminal, setTerminal] = useState<TerminalKey>('domestic');
  const [viewMode, setViewMode] = useState<ViewMode>('presentation');

  const handleViewModeChange = (nextMode: ViewMode) => {
    setViewMode(nextMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      {viewMode === 'presentation' ? (
        <PresentationView
          terminal={terminal}
          onTerminalChange={setTerminal}
          viewMode={viewMode}
          onViewModeChange={handleViewModeChange}
        />
      ) : (
        <div className="min-h-screen bg-white text-[#141413]">
          {/* Slim top version switcher strip in Classic Deck mode so Navbar keeps its pure 3-zone layout */}
          <div className="no-print border-b border-[#E7E5E4] bg-milky-mesh py-2">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
              <span className="text-xs text-[#57534E]">
                Viewing <span className="font-semibold text-[#141413]">Classic Deck</span>
              </span>
              <VersionSwitcher
                mode={viewMode}
                onChange={handleViewModeChange}
                compact
              />
            </div>
          </div>

          <Navbar />
          <main>
            <OrangeOdysseySection terminal={terminal} />
            <OriginSection />
            <MenuSection terminal={terminal} onTerminalChange={setTerminal} />
            <FinancialsSection terminal={terminal} onTerminalChange={setTerminal} />
            <AirportSection />
          </main>
          <PartnershipFooter />
        </div>
      )}
    </MotionConfig>
  );
}
