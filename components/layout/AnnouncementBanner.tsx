/**
 * Announcement Banner
 * A strip under the header on the homepage. For now it celebrates Avni's tenth year
 * (the project started in mid-2016), thanking everyone who has been part of the journey.
 * Fixed under the 72px header: 36px tall on phones, 44px from md up, which the hero's
 * top padding (108px / 120px / 140px) already leaves room for.
 */

import Link from 'next/link';
import { ArrowRight, PartyPopper } from 'lucide-react';

export default function AnnouncementBanner() {
  return (
    <div className="ribbon-shine fixed top-[72px] left-0 right-0 z-40 h-9 md:h-11 flex items-center overflow-hidden bg-[linear-gradient(90deg,#EE5A2C_0%,#F5873A_45%,#F7B53D_100%)] shadow-md">
      <div className="relative max-w-7xl w-full mx-auto px-4 lg:px-8 flex items-center justify-center gap-2.5 sm:gap-4">
        <span className="inline-flex items-baseline gap-1 rounded-md bg-white px-2 py-0.5 shadow-sm whitespace-nowrap">
          <span className="font-anek font-extrabold text-base md:text-xl leading-none text-[#D9481C]">10</span>
          <span className="font-anek font-bold text-[10px] md:text-xs leading-none tracking-wider text-[#D9481C]">YEARS</span>
        </span>
        <PartyPopper size={18} className="hidden sm:block flex-shrink-0 text-white" aria-hidden />
        <p className="font-anek font-semibold text-[13px] sm:text-base md:text-lg leading-tight text-white truncate [text-shadow:0_1px_1px_rgba(120,40,0,0.25)]">
          <span className="hidden sm:inline">10 years of Avni. Thank you for being part of this journey!</span>
          <span className="sm:hidden">Thank you for being part of this journey!</span>
        </p>
        <Link
          href="/about/"
          className="hidden md:inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 font-anek font-semibold text-sm text-[#C2410C] shadow-sm hover:bg-[#FFF3EC] transition-colors whitespace-nowrap"
        >
          Our story <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
