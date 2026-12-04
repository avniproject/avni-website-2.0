/**
 * Hero options (not linked, not indexed)
 * Four ways to put people at the top of the homepage, for choosing one before it goes into
 * preview A or B. Every photo is a real one from a partner visit already on the site, captioned
 * with where it was taken.
 */

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import BookDemoLink from '@/components/ui/BookDemoLink';
import Highlight from '@/components/ui/Highlight';

export const metadata: Metadata = {
  title: 'Hero options | Avni',
  robots: { index: false, follow: false },
};

const WIDTH = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const PRIMARY = 'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#2a7559] text-white font-noto text-[15px] font-semibold hover:bg-[#1f5a43] transition-colors';
const SECONDARY = 'inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#D0D5DD] bg-white text-[#0b2540] font-noto text-[15px] font-semibold hover:border-[#2a7559] hover:text-[#2a7559] transition-colors';
const H1 = 'font-anek font-bold text-4xl sm:text-5xl lg:text-[58px] leading-[1.05] text-[#0b2540]';
const LEDE = 'font-noto text-lg leading-relaxed text-[#475467]';

const PHOTOS = {
  walk: { src: '/img/2023-10-04-my-reflections-from-first-Avni-field-visit-after-joining-as-ba/arogya_saheli_remote_village_visit.webp', alt: 'An Arogya Saheli walks to a home visit in a remote village', caption: 'On the way to a home visit · Dharampur, Gujarat' },
  hands: { src: '/img/2026-06-16-inside-ashwini-community-healthcare-nilgiris/ashwini-6.webp', alt: 'A health worker records a visit in the Avni app', caption: 'Recording a visit in Avni · Ashwini, Nilgiris' },
  homeVisit: { src: '/img/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/ASHWINI_Community_Pro_1.webp', alt: 'A health worker checks a child at the doorway of a thatched home', caption: 'A home visit · Ashwini, Gudalur' },
  sahelis: { src: '/img/2023-10-04-my-reflections-from-first-Avni-field-visit-after-joining-as-ba/dharampur_arogya_saheli.webp', alt: 'A room full of Arogya Sahelis in pink saris, hands raised', caption: 'Arogya Sahelis at their monthly meeting · Dharampur, Gujarat' },
  child: { src: '/img/2024-09-17-My-First-Field-Visit-to-Harsha-Trust-Seeing-Avni’s-Impact-in-Action/APF_Blog_3.webp', alt: 'A field worker measures a young child', caption: 'Child growth monitoring · Harsha Trust, Odisha' },
  water: { src: '/img/2024-11-11-jal-jeevan-mission-arghyam/1.webp', alt: 'Villagers gathered for a meeting in front of a house', caption: 'A village meeting · Jal Jeevan Mission, with Arghyam' },
  sports: { src: '/img/2026-07-20-visiting-khelmel-raigarh/khelmel-4.webp', alt: 'Children playing on a village ground', caption: 'Sports for children · Khelmel, Raigarh' },
  crafts: { src: '/img/2026-08-06-udgam-handicrafts-mumbai/udgam-6.webp', alt: 'A register and a phone side by side as work moves to Avni', caption: 'From register to phone · Udgam, Mumbai' },
  teens: { src: '/img/2025-05-02-ihmp-strengthening-adolescent-health/I2.webp', alt: 'Adolescent girls at a session with a tablet', caption: 'Adolescent health sessions · IHMP' },
};

function OptionLabel({ n, title, note }: { n: number; title: string; note: string }) {
  return (
    <div className="bg-[#FFF7E6] border-y border-[#F3D9A4]">
      <div className={`${WIDTH} py-3 font-noto text-sm text-[#5C4512]`}>
        <span className="font-bold">Option {n}: {title}.</span> {note}
      </div>
    </div>
  );
}

function Caption({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-noto text-xs ${dark ? 'text-white/85' : 'text-[#667085]'}`}>{children}</p>
  );
}

function Buttons() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Link href="/signup" className={PRIMARY}>Get started <ArrowRight size={16} /></Link>
      <BookDemoLink className={SECONDARY}>Book a demo</BookDemoLink>
    </div>
  );
}

function Phone({ width = 'w-[150px]' }: { width?: string }) {
  return (
    <div className={`${width} rounded-[26px] bg-[#0b2540] p-1.5 shadow-[0_20px_50px_rgba(11,37,64,0.3)]`}>
      <div className="relative aspect-[400/638] rounded-[20px] overflow-hidden bg-white">
        <video src="/img/home/offline-dashboard.mp4" aria-label="The Avni field app on a phone, working offline" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

export default function HeroOptions() {
  return (
    <>
      <Header />
      <main className="pt-[72px] [&_p]:hyphens-none">
        <div className={`${WIDTH} py-8`}>
          <h1 className="font-anek font-bold text-2xl text-[#0b2540] mb-1">Homepage hero: four ways to show people</h1>
          <p className="font-noto text-[15px] text-[#475467]">Same words and buttons in each, only the placement of photos changes. All photos are from partner visits already on the site. Options 5 to 7 are shorter takes on the full-width photo, for preview A.</p>
        </div>

        {/* 8. Preview B as a homepage: a short promise, then people and the app as one big picture */}
        <OptionLabel n={8} title="B, made to feel like a homepage" note="Shorter words, then one big picture right in the first screen: five photos edge to edge with the Avni app rising out of the middle. Captions move into the photos, so it reads as a front door, not a report." />
        <section className="relative bg-white pt-12 md:pt-16 overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-[45%] bg-[#EEF5F1]" aria-hidden />
          <div className={`relative ${WIDTH} text-center`}>
            <h2 className="font-anek text-[34px] sm:text-[52px] lg:text-[60px] leading-[1.05] text-[#0b2540] mb-5">
              <span className="font-light">Every visit </span><span className="font-semibold"><Highlight>recorded.</Highlight></span>{' '}
              <br className="hidden sm:block" />
              <span className="font-light">Every programme </span><span className="font-semibold"><Highlight>measured.</Highlight></span>
            </h2>
            <p className={`${LEDE} max-w-2xl mx-auto mb-7`}>Avni is the open-source app NGO frontline teams use to run field programmes, even offline.</p>
            <div className="flex justify-center mb-12 md:mb-14"><Buttons /></div>
          </div>
          <div className="relative">
            <ul className="grid grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3 px-2 md:px-3">
              {[
                { p: PHOTOS.homeVisit, sector: 'Health' },
                { p: PHOTOS.water, sector: 'Water' },
                { p: PHOTOS.teens, sector: 'Adolescents' },
                { p: PHOTOS.sports, sector: 'Sports' },
                { p: PHOTOS.crafts, sector: 'Livelihoods' },
              ].map(({ p, sector }, i) => (
                <li key={sector} className={`relative h-[220px] sm:h-[300px] lg:h-[380px] rounded-xl overflow-hidden ${i > 2 ? 'hidden lg:block' : ''}`}>
                  <Image src={p.src} alt={p.alt} title={p.caption} fill sizes="(max-width: 1024px) 33vw, 20vw" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-black/0" aria-hidden />
                  {/* the photo under the phone (middle of three on phones, of five on desktop) drops its label */}
                  <p className={`absolute left-3 bottom-3 right-3 text-left ${i === 1 ? 'max-lg:hidden' : ''} ${i === 2 ? 'lg:hidden' : ''}`}>
                    <span className="block font-anek font-semibold text-white text-base md:text-lg leading-tight">{sector}</span>
                    <span className="hidden md:block font-noto text-[11px] text-white/80">{p.caption.split(' · ')[1]}</span>
                  </p>
                </li>
              ))}
            </ul>
            <div className="absolute left-1/2 -translate-x-1/2 -top-6 md:-top-10"><Phone width="w-[120px] sm:w-[150px] lg:w-[190px]" /></div>
          </div>
          <div className="h-10 md:h-14" />
        </section>

        {/* Shorter takes on the full-width photo, for preview A */}
        <OptionLabel n={5} title="Half and half" note="Words on white on the left, the photo fills the right half to the edge of the screen. About half the height of the full-width banner." />
        <section className="bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[500px]">
            <div className="relative h-[240px] sm:h-[320px] lg:h-auto lg:order-2">
              <Image src={PHOTOS.sahelis.src} alt={PHOTOS.sahelis.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[65%_center]" />
              <p className="absolute right-3 bottom-3 rounded-full bg-black/55 px-3 py-1 font-noto text-[11px] text-white">{PHOTOS.sahelis.caption}</p>
            </div>
            <div className="flex items-center px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-14 py-12 lg:py-16">
              <div className="max-w-xl">
                <p className="font-noto text-sm font-semibold text-[#2a7559] mb-3">Open source · For NGOs and their frontline teams</p>
                <h2 className={`${H1} mb-5`}>The app for <Highlight>frontline teams</Highlight> at NGOs</h2>
                <p className={`${LEDE} mb-8`}>Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.</p>
                <Buttons />
              </div>
            </div>
          </div>
        </section>

        <OptionLabel n={6} title="Short banner" note="Same full-width photo with the words on it, cut to about 440px tall, with fewer lines of text." />
        <section className="relative h-[440px] sm:h-[460px] flex items-center overflow-hidden bg-[#1c1917]">
          <Image src={PHOTOS.sahelis.src} alt={PHOTOS.sahelis.alt} fill sizes="100vw" className="object-cover object-[70%_45%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/10" aria-hidden />
          <div className={`relative ${WIDTH} w-full`}>
            <div className="max-w-2xl">
              <h2 className="font-anek font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] text-white mb-4">The app for <Highlight variant="underline">frontline teams</Highlight> at NGOs</h2>
              <p className="font-noto text-lg leading-relaxed text-white/90 mb-7 max-w-lg">Collect data on the phone, even offline. Follow up every person. See progress as it happens.</p>
              <Buttons />
            </div>
          </div>
          <p className="absolute right-4 bottom-3 font-noto text-[11px] text-white/75">{PHOTOS.sahelis.caption}</p>
        </section>

        <OptionLabel n={7} title="Words first, then a wide photo strip" note="Words and buttons on white, side by side; under them a wide, shallow strip of the photo across the screen." />
        <section className="bg-white pt-12 md:pt-16">
          <div className={`${WIDTH} grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-12 items-end mb-10`}>
            <h2 className={H1}>The app for <Highlight>frontline teams</Highlight> at NGOs</h2>
            <div>
              <p className={`${LEDE} mb-6`}>Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.</p>
              <Buttons />
            </div>
          </div>
          <div className="relative h-[220px] sm:h-[280px] lg:h-[320px]">
            <Image src={PHOTOS.sahelis.src} alt={PHOTOS.sahelis.alt} fill sizes="100vw" className="object-cover object-[50%_55%]" />
            <p className="absolute right-4 bottom-3 rounded-full bg-black/55 px-3 py-1 font-noto text-[11px] text-white">{PHOTOS.sahelis.caption}</p>
          </div>
        </section>

        {/* 1. Split: one strong photo with the app on top of it */}
        <OptionLabel n={1} title="Person and product together" note="One field photo on the right, the Avni app laid over its corner. Says: real people use this, and here is what they use." />
        <section className="bg-white py-14 md:py-20">
          <div className={`${WIDTH} grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-12 lg:gap-16 items-center`}>
            <div>
              <h2 className={`${H1} mb-5`}>The app for frontline teams at NGOs</h2>
              <p className={`${LEDE} mb-8 max-w-xl`}>Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.</p>
              <Buttons />
            </div>
            <div className="relative max-w-[440px] w-full mx-auto lg:mr-0 pl-10 sm:pl-16 pb-10">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <Image src={PHOTOS.walk.src} alt={PHOTOS.walk.alt} fill sizes="(max-width: 1024px) 80vw, 400px" className="object-cover" priority />
              </div>
              <div className="absolute left-0 bottom-0"><Phone width="w-[120px] sm:w-[140px]" /></div>
              <div className="mt-3 pl-[110px] sm:pl-[130px]"><Caption>{PHOTOS.walk.caption}</Caption></div>
            </div>
          </div>
        </section>

        {/* 2. Full-width photo behind the words */}
        <OptionLabel n={2} title="Full-width photo" note="The photo fills the top of the page and the words sit on it. Most emotional; needs one very good wide photo, and the words must stay short." />
        <section className="relative min-h-[560px] md:min-h-[620px] flex items-end md:items-center overflow-hidden">
          <Image src={PHOTOS.sahelis.src} alt={PHOTOS.sahelis.alt} fill sizes="100vw" className="object-cover object-[60%_center]" />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/75 via-black/45 to-black/0" aria-hidden />
          <div className={`relative ${WIDTH} w-full py-14`}>
            <div className="max-w-xl">
              <h2 className="font-anek font-bold text-4xl sm:text-5xl lg:text-[58px] leading-[1.05] text-white mb-5">The app for frontline teams at NGOs</h2>
              <p className="font-noto text-lg leading-relaxed text-white/90 mb-8">Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.</p>
              <Buttons />
              <div className="mt-10"><Caption dark>{PHOTOS.sahelis.caption}</Caption></div>
            </div>
          </div>
        </section>

        {/* 3. Words first, then a row of photos across sectors */}
        <OptionLabel n={3} title="A row of partners at work" note="Words centred, then five photos from five kinds of work, each named. Shows breadth and keeps the message sector-neutral." />
        <section className="bg-white py-14 md:py-20">
          <div className={`${WIDTH} text-center`}>
            <h2 className={`${H1} mb-5`}>The app for frontline teams at NGOs</h2>
            <p className={`${LEDE} max-w-2xl mx-auto mb-8`}>Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.</p>
            <div className="flex justify-center mb-12"><Buttons /></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible snap-x pb-2">
              {[
                { p: PHOTOS.homeVisit, sector: 'Health' },
                { p: PHOTOS.water, sector: 'Water' },
                { p: PHOTOS.teens, sector: 'Adolescents' },
                { p: PHOTOS.sports, sector: 'Sports' },
                { p: PHOTOS.crafts, sector: 'Livelihoods' },
              ].map(({ p, sector }, i) => (
                <figure key={sector} className={`snap-start flex-shrink-0 w-[70%] sm:w-[40%] lg:w-auto ${i % 2 ? 'lg:mt-8' : ''}`}>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                    <Image src={p.src} alt={p.alt} fill sizes="(max-width: 1024px) 70vw, 240px" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 font-noto text-xs font-semibold text-[#0b2540]">{sector}</span>
                  </div>
                  <figcaption className="mt-2 text-left"><Caption>{p.caption.split(' · ')[1]}</Caption></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Product in the middle, people either side */}
        <OptionLabel n={4} title="People either side of the app" note="Keeps the app at the centre (like preview B), with the people who use it on both sides." />
        <section className="bg-gradient-to-b from-white to-[#EEF5F1] pt-14 md:pt-20">
          <div className={`${WIDTH} text-center`}>
            <h2 className={`${H1} mb-5`}>The app for frontline teams at NGOs</h2>
            <p className={`${LEDE} max-w-2xl mx-auto mb-8`}>Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.</p>
            <div className="flex justify-center mb-12"><Buttons /></div>
            <div className="max-w-4xl mx-auto grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-4 sm:gap-8 items-end pb-14">
              <figure>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden"><Image src={PHOTOS.hands.src} alt={PHOTOS.hands.alt} fill sizes="(max-width: 768px) 30vw, 340px" className="object-cover" /></div>
                <figcaption className="mt-2 text-left hidden sm:block"><Caption>{PHOTOS.hands.caption}</Caption></figcaption>
              </figure>
              <div className="mb-6"><Phone width="w-[110px] sm:w-[190px]" /></div>
              <figure>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden"><Image src={PHOTOS.child.src} alt={PHOTOS.child.alt} fill sizes="(max-width: 768px) 30vw, 340px" className="object-cover" /></div>
                <figcaption className="mt-2 text-left hidden sm:block"><Caption>{PHOTOS.child.caption}</Caption></figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
