/**
 * Announcement Banner
 * A thin strip under the header on the homepage. For now it marks Avni's tenth year
 * (the project started in mid-2016) and the new website that launches with it.
 * Same height as before (36px, fixed under the 72px header), so the hero's spacing still fits.
 */

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AnnouncementBanner() {
  return (
    <div className="fixed top-[72px] left-0 right-0 z-40 h-9 flex items-center bg-gradient-to-r from-[#FFF3D6] via-[#FFF8EA] to-[#FDE8DA] border-b border-[#F3DFC4]">
      <div className="max-w-7xl w-full mx-auto px-4 lg:px-8 flex items-center justify-center gap-2.5 sm:gap-3">
        <span className="inline-flex items-center rounded-full bg-[#B8481F] px-2.5 py-0.5 font-anek font-bold text-[11px] sm:text-xs leading-tight tracking-wide text-white whitespace-nowrap">
          10 YEARS
        </span>
        <p className="font-noto text-[12px] sm:text-sm text-[#5C2D12] truncate">
          <span className="hidden sm:inline">Avni turns 10 (2016–2026), and we&apos;re marking it with a new website.</span>
          <span className="sm:hidden">Avni turns 10, with a new website</span>
        </p>
        <Link href="/about/" className="hidden md:inline-flex items-center gap-1 font-noto text-sm font-semibold text-[#B8481F] hover:text-[#8F3714] whitespace-nowrap">
          Our story <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
