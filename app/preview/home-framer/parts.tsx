'use client';

/**
 * Interactive pieces of the Framer-design homepage preview: the "How Avni works" video card,
 * the rotating testimonial band and the use-case list beside its video.
 */

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { VideoModal } from '@/components/ui';

export function HowAvniWorksCard() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group relative block w-full aspect-[4/3] rounded-xl overflow-hidden shadow-2xl bg-[#e9f2ec] text-left"
        aria-label="Play: how Avni works"
      >
        <Image src="/img/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/ASHWINI_Community_Pro_1.webp" alt="" fill sizes="300px" className="object-cover" />
        <span className="absolute left-1/2 -translate-x-1/2 bottom-5 inline-flex items-center gap-2 rounded-md bg-[#FECE66] px-4 py-2.5 font-[family-name:var(--font-rufina)] text-base text-[#24293B] shadow group-hover:bg-[#ffd97f] whitespace-nowrap">
          How Avni works <Play size={16} className="fill-current" />
        </span>
      </button>
      <VideoModal
        isOpen={open}
        onClose={() => setOpen(false)}
        videoId="Xt9EUNXKfWI"
        title="Transforming Field Work for NGOs"
        description="See how NGOs across India use Avni in their field programmes."
        ctaText="Get started"
        ctaLink="/signup"
      />
    </>
  );
}

export function QuoteRotator({ quotes }: { quotes: { quote: string; by: string }[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % quotes.length), 7000);
    return () => clearInterval(t);
  }, [quotes.length]);
  return (
    <div>
      <blockquote className="min-h-[150px] md:min-h-[120px]">
        <p className="font-[family-name:var(--font-rufina)] text-xl md:text-2xl leading-snug text-[#24293B]">“{quotes[i].quote}”</p>
        <footer className="mt-4 text-sm text-[#55524F]">— {quotes[i].by}</footer>
      </blockquote>
      <div className="mt-6 inline-flex gap-2 rounded-full bg-white/50 px-3 py-2">
        {quotes.map((q, n) => (
          <button key={q.by} onClick={() => setI(n)} aria-label={`Quote ${n + 1}`} className={`w-2 h-2 rounded-full ${n === i ? 'bg-white' : 'bg-white/50'}`} />
        ))}
      </div>
    </div>
  );
}

export function UseCaseList({ items }: { items: { title: string; text: string; href: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="border-t border-[#D7C9B7]">
      {items.map((it, n) => (
        <li key={it.title} className="border-b border-[#D7C9B7]">
          <button onClick={() => setOpen(n)} className="w-full flex items-start gap-4 py-5 text-left">
            <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[#FECE66] text-xs text-[#24293B]">{String(n + 1).padStart(2, '0')}</span>
            <span>
              <span className="block font-[family-name:var(--font-rufina)] text-xl text-[#24293B]">{it.title}</span>
              {open === n && (
                <span className="block mt-2 text-[15px] leading-relaxed text-[#55524F]">
                  {it.text} <a href={it.href} className="font-semibold text-[#2A6049] hover:underline">Learn more</a>
                </span>
              )}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}
