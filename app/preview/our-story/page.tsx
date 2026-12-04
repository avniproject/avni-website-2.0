/**
 * Our story preview (not linked, not indexed)
 * Draft of the new About page: Avni's ten years as a journey, from the team's Bahmni years to
 * today. Every fact comes from Samanvay's deck, the old Avni and Samanvay sites, or the blog's
 * yearly reviews; every photo is from the blog. Founders and team are left out until agreed.
 */

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BookDemoLink from '@/components/ui/BookDemoLink';
import FadeIn from '@/components/ui/FadeIn';
import Highlight from '@/components/ui/Highlight';

export const metadata: Metadata = {
  title: 'Our story preview | Avni',
  robots: { index: false, follow: false },
};

const WIDTH = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const EYEBROW = 'font-noto text-sm font-semibold text-[#C2410C] mb-3';
const H2 = 'font-anek font-bold text-3xl md:text-[40px] leading-tight text-[#0b2540]';
const PRIMARY = 'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#2a7559] text-white font-noto text-[15px] font-semibold hover:bg-[#1f5a43] transition-colors';
const SECONDARY = 'inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#D0D5DD] bg-white text-[#0b2540] font-noto text-[15px] font-semibold hover:border-[#2a7559] hover:text-[#2a7559] transition-colors';

interface Milestone {
  year: string;
  title: string;
  text: string;
  photo?: { src: string; alt: string; caption: string };
  link?: { href: string; label: string };
}

const journey: Milestone[] = [
  {
    year: '2012–16',
    title: 'Before Avni: Bahmni',
    text: 'The team that would start Samanvay builds and scales Bahmni, an open-source hospital system. It now runs at 500+ sites and won the UNDP award for the most important open source product of 2024.',
  },
  {
    year: '2016',
    title: 'Samanvay starts, and so does Avni',
    text: 'Samanvay Foundation is set up as a non-profit technology organisation in Bengaluru. It starts building OpenCHS (Open Community Health System), the platform that becomes Avni, for community health workers in villages and slums, below the level of the primary health centre.',
  },
  {
    year: '2017',
    title: 'The first partners',
    text: 'Ashwini in Gudalur and SEWA Rural in Gujarat put their community health programmes on the platform. Social Alpha backs its development until 2020.',
    photo: { src: '/img/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/ASHWINI_training.webp', alt: 'The Ashwini community health team standing outside their centre', caption: 'The Ashwini team, Gudalur' },
    link: { href: '/blog/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/', label: 'Ashwini’s story' },
  },
  {
    year: '2018',
    title: 'From data entry to health workers',
    text: 'Calcutta Kids moves from a data-entry system to one run by its own community health workers on Avni. Project Tech4Dev (Chintu Gudiya Foundation) starts supporting Avni’s product and community.',
  },
  {
    year: '2019',
    title: 'Beyond health',
    text: 'Avni starts tracking the rejuvenation of water bodies with ATE Chandra Foundation, taking it beyond health. Water, education and social welfare follow, and Avni (अवनि, “earth”) becomes a platform for field work of every kind.',
    link: { href: '/resources/case-studies/2025-04-30-restoring-waterbodies-avni-atecf/', label: 'The water bodies story' },
  },
  {
    year: '2023',
    title: 'The first Avni conference',
    text: 'NGOs using Avni, the Samanvay team and partners meet in Goa for the first Avni conference, to share what works in the field and shape what comes next.',
    photo: { src: '/img/2023-01-12-avni-conference-goa/common/avni-tshirt-group-photo.webp', alt: 'Everyone at the first Avni conference in matching Avni T-shirts on a lawn in Goa', caption: 'The first Avni conference, Goa' },
  },
  {
    year: '2024',
    title: 'A digital public good',
    text: 'Avni is added to the Digital Public Goods Registry, recognised as open-source software that helps meet the Sustainable Development Goals.',
    photo: { src: '/img/2024-12-20-avni-in-2024/conf-group-photo.webp', alt: 'NGO partners and the Avni team at the second Avni conference', caption: 'The second Avni conference, Goa' },
  },
  {
    year: '2025',
    title: 'Helping more NGOs start',
    text: 'Avni Launchpad, a mentoring programme for NGOs going digital, starts with 49 applications and 13 organisations in its first cohort. The third Avni conference brings 18 NGOs to Mahabalipuram.',
    photo: { src: '/img/2025-12-22-avni-in-2025/Launchpad-1.webp', alt: 'Sessions and a group photo from the first Avni Launchpad cohort', caption: 'The first Avni Launchpad cohort' },
  },
  {
    year: '2026',
    title: 'Ten years on',
    text: 'Avni is used by 60+ nonprofits and has reached more than 11 million people. Thank you to every partner, field worker and supporter who has been part of this journey.',
    photo: { src: '/img/2025-12-22-avni-in-2025/Mahaballipuram.webp', alt: 'NGO partners and the Avni team at the third Avni conference', caption: 'The third Avni conference, Mahabalipuram' },
  },
];

const work = [
  { title: 'Build open-source platforms', text: 'Bahmni for hospitals, Avni for field programmes. Free to use, with no licence fee.' },
  { title: 'Provide implementation support', text: 'We help NGOs set up Avni for their programme, train their teams and stay with them as they grow.' },
  { title: 'Strengthen the tech ecosystem', text: 'Conferences, Launchpad and an open community, so more of the development sector can use technology well.' },
];

function MilestoneCard({ m }: { m: Milestone }) {
  // Photo beside the text rather than above it, so each step stays short
  return (
    <div className="flex rounded-2xl bg-white border border-[#EAE7E0] overflow-hidden shadow-[0_8px_30px_rgba(11,37,64,0.06)]">
      {m.photo && (
        <figure className="relative w-[38%] flex-shrink-0 min-h-[150px]">
          <Image src={m.photo.src} alt={m.photo.alt} fill sizes="(max-width: 768px) 35vw, 180px" className="object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-black/0 px-2.5 pt-6 pb-1.5 font-noto text-[10px] leading-tight text-white">{m.photo.caption}</figcaption>
        </figure>
      )}
      <div className="p-4 md:p-5">
        <h3 className="font-anek font-bold text-lg md:text-xl text-[#0b2540] mb-1"><span className="sr-only">{m.year}: </span>{m.title}</h3>
        <p className="font-noto text-sm leading-relaxed text-[#475467]">{m.text}</p>
        {m.link && (
          <Link href={m.link.href} className="inline-flex items-center gap-1.5 mt-2 font-noto text-sm font-semibold text-[#2a7559] hover:text-[#1f5a43]">
            {m.link.label} <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </div>
  );
}

function YearTag({ year }: { year: string }) {
  return (
    <span className="inline-block rounded-lg bg-[linear-gradient(90deg,#EE5A2C,#F5873A)] px-3 py-1.5 font-anek font-bold text-lg md:text-xl leading-none text-white shadow-sm whitespace-nowrap">
      {year}
    </span>
  );
}

export default function OurStoryPreview() {
  return (
    <>
      <Header />
      <main className="pt-[72px] [&_p]:hyphens-none">
        {/* Hero: ten years, and why we exist */}
        <section className="bg-[#FFF7EE] py-14 md:py-20">
          <div className={`${WIDTH} max-w-4xl text-center`}>
            <p className={EYEBROW}>Our story · 2016–2026</p>
            <h1 className="font-anek font-bold text-4xl sm:text-5xl lg:text-[60px] leading-[1.05] text-[#0b2540] mb-6">
              Ten years of making technology work for the <Highlight>last mile</Highlight>
            </h1>
            <p className="font-noto text-lg md:text-xl leading-relaxed text-[#475467] max-w-2xl mx-auto">
              Avni is built by Samanvay Foundation, a non-profit technology organisation. Our vision is to make technology affordable, accessible and practical for the last mile.
            </p>
          </div>
        </section>

        {/* The journey: a line down the middle with years on it, milestones either side (one side on phones) */}
        <section className="bg-white py-14 md:py-20">
          <div className={WIDTH}>
            <div className="max-w-2xl mb-10 md:mb-12 md:mx-auto md:text-center">
              <p className={EYEBROW}>Avni’s journey</p>
              <h2 className={H2}>From one health programme to 60+ nonprofits</h2>
            </div>
            <ol className="relative" aria-label="Avni’s journey, year by year">
              <span className="absolute top-0 bottom-0 left-[11px] md:left-1/2 md:-translate-x-1/2 w-[3px] bg-[linear-gradient(180deg,#F7B53D,#EE5A2C_60%,#2a7559)] rounded-full" aria-hidden />
              {/* on desktop each step tucks up beside the previous one, which sits on the other side of the line */}
              {journey.map((m, i) => (
                <li key={m.year} className={`relative grid grid-cols-[24px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] gap-x-4 md:gap-x-8 pb-6 md:pb-0 last:pb-0 ${i ? 'md:-mt-16' : ''}`}>
                  {/* marker on the line */}
                  <span className="col-start-1 md:col-start-2 row-start-1 flex justify-center pt-2" aria-hidden>
                    <span className="w-[14px] h-[14px] rotate-45 rounded-[3px] bg-white border-[3px] border-[#EE5A2C]" />
                  </span>
                  <FadeIn className={`col-start-2 row-start-1 ${i % 2 ? 'md:col-start-3' : 'md:col-start-1'}`}>
                    <div className={`mb-2 ${i % 2 ? '' : 'md:text-right'}`}><YearTag year={m.year} /></div>
                    <MilestoneCard m={m} />
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What we do */}
        <section className="bg-[#F7F6F2] py-16 md:py-24">
          <div className={WIDTH}>
            <div className="max-w-2xl mb-10">
              <p className={EYEBROW}>What we do</p>
              <h2 className={H2}>Three things, for ten years</h2>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {work.map((w, i) => (
                <li key={w.title} className="rounded-2xl bg-white border border-[#EAE7E0] p-7">
                  <p className="font-anek font-bold text-3xl text-[#EE5A2C] mb-3">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="font-anek font-bold text-xl text-[#0b2540] mb-2">{w.title}</h3>
                  <p className="font-noto text-[15px] leading-relaxed text-[#475467]">{w.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Thank you, and next step */}
        <section className="bg-white py-16 md:py-24">
          <div className={`${WIDTH} max-w-3xl text-center`}>
            <h2 className={`${H2} mb-4`}>Be part of the next ten years</h2>
            <p className="font-noto text-[17px] leading-relaxed text-[#475467] mb-8">Start with Avni for your programme, or talk to us about what you need.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/signup" className={PRIMARY}>Get started <ArrowRight size={16} /></Link>
              <BookDemoLink className={SECONDARY}>Book a demo</BookDemoLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
