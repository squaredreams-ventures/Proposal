import React from 'react';
import { CitraahaLogo, PauseMotif } from './CitraahaLogo';

export function PartnershipFooter() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-[#E7E5E4] bg-milky-mesh py-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <CitraahaLogo height={26} />
          <p className="text-xs sm:text-sm text-[#57534E] flex items-center gap-2">
            <PauseMotif />
            <span>Pure Valencia. Pressed Live. Zero Hidden Drama.</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#57534E]">
          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('story');
            }}
            className="hover:text-[#141413] transition-colors"
          >
            Story
          </a>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('menu');
            }}
            className="hover:text-[#141413] transition-colors"
          >
            Menu
          </a>
          <a
            href="#financials"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('financials');
            }}
            className="hover:text-[#141413] transition-colors"
          >
            Financials
          </a>
          <a
            href="#airports"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('airports');
            }}
            className="hover:text-[#141413] transition-colors"
          >
            For Airports
          </a>
          <a
            href="https://www.linkedin.com/in/sreenivasmajji"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#141413] hover:text-[#F58220] transition-colors"
          >
            Srinivas Majji · LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
