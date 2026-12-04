/**
 * Our story preview (not linked, not indexed), also served at /preview/our-story-calm
 * Draft of the new About page, presented the way atecf.org/about does it: the story told in a few
 * paragraphs, the journey grouped into four eras on one line, photos standing on their own, and
 * every section shaped the same (small label, heading, short text, space). Every fact comes from
 * Samanvay's deck, the old Avni and Samanvay sites, or the blog's yearly reviews.
 */

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BookDemoLink from '@/components/ui/BookDemoLink';
import Highlight from '@/components/ui/Highlight';

export const metadata: Metadata = {
  title: 'Our story preview | Avni',
  robots: { index: false, follow: false },
};

const NARROW = 'max-w-2xl mx-auto px-4 sm:px-6 text-center';
const WIDE = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const LABEL = 'font-noto text-sm font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-4';
const H2 = 'font-anek font-bold text-3xl md:text-[38px] leading-tight text-[#0b2540]';
const BODY = 'font-noto text-[18px] md:text-[20px] leading-[1.8] text-[#475467]';
const LINK = 'font-semibold text-[#2a7559] hover:text-[#1f5a43]';
const PRIMARY = 'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#2a7559] text-white font-noto text-[15px] font-semibold hover:bg-[#1f5a43] transition-colors';
const SECONDARY = 'inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#D0D5DD] bg-white text-[#0b2540] font-noto text-[15px] font-semibold hover:border-[#2a7559] hover:text-[#2a7559] transition-colors';

interface Era {
  years: string;
  title: string;
  points: React.ReactNode[];
}

const eras: Era[] = [
  {
    years: '2012–2016',
    title: 'Before Avni',
    points: [
      'The team that would start Samanvay builds and scales Bahmni, an open-source hospital system',
      'Bahmni now runs at 500+ sites',
      'It won the UNDP award for the most important open source product of 2024',
    ],
  },
  {
    years: '2016–2018',
    title: 'The beginning',
    points: [
      'Samanvay Foundation is set up in Bengaluru in 2016',
      'It builds OpenCHS, the platform that becomes Avni, for community health workers below the primary health centre',
      <>Ashwini and SEWA Rural are the first partners, in 2017 (<Link href="/blog/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/" className={LINK}>Ashwini’s story</Link>)</>,
      'Calcutta Kids moves its health workers onto Avni in 2018',
      'Social Alpha backs development until 2020; Project Tech4Dev (Chintu Gudiya Foundation) from 2018',
    ],
  },
  {
    years: '2019–2022',
    title: 'Beyond health',
    points: [
      <>Avni starts tracking the rejuvenation of water bodies with ATE Chandra Foundation in 2019 (<Link href="/resources/case-studies/2025-04-30-restoring-waterbodies-avni-atecf/" className={LINK}>the story</Link>)</>,
      'Water, education and social welfare programmes follow',
      'Avni (अवनि, “earth”) becomes a platform for field work of every kind',
    ],
  },
  {
    years: '2023–2026',
    title: 'A community and a public good',
    points: [
      'The first Avni conference brings NGOs and partners together in Goa, 2023',
      'Avni joins the Digital Public Goods Registry, 2024',
      'Avni starts Launchpad in 2025 to help NGOs go digital, and has run four cohorts so far',
      'The third conference brings 18 NGOs to Mahabalipuram, 2025',
      'Ten years on: 60+ nonprofits, more than 11 million people reached',
    ],
  },
];

const photos = [
  { src: '/img/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/ASHWINI_training.webp', alt: 'The Ashwini community health team standing outside their centre', caption: 'The Ashwini team, Gudalur, 2017 onwards' },
  { src: '/img/2023-01-12-avni-conference-goa/common/avni-tshirt-group-photo.webp', alt: 'Everyone at the first Avni conference in matching Avni T-shirts on a lawn in Goa', caption: 'The first Avni conference, Goa, 2023' },
  { src: '/img/2025-12-22-avni-in-2025/Launchpad-1.webp', alt: 'Sessions and a group photo from the first Avni Launchpad cohort', caption: 'The first Launchpad cohort, 2025' },
];

// Founders and team: one section. Filled in from the photos and roles Nupoor shares; until then
// the preview shows a note in its place. Founders go first and say so in their role.
const teamPhoto: { src: string; alt: string; caption: string } | null = null;
const team: { name: string; role: string; photo: string; linkedin?: string }[] = [];

const work = [
  { title: 'Build open-source platforms', text: 'Bahmni for hospitals, Avni for field programmes. Free to use, with no licence fee.' },
  { title: 'Provide implementation support', text: 'We help NGOs set up Avni for their programme, train their teams and stay with them as they grow.' },
  { title: 'Strengthen the tech ecosystem', text: 'Conferences, Launchpad and an open community, so more of the development sector can use technology well.' },
];

export default function OurStoryPreview() {
  return (
    <>
      <Header />
      <main className="pt-[72px] [&_p]:hyphens-none [&_li]:hyphens-none">
        {/* Opening */}
        <section className="bg-[#FFF7EE] py-20 md:py-28">
          <div className={NARROW}>
            <p className={LABEL}>Our story</p>
            <h1 className="font-anek font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-[#0b2540]">
              Ten years of making technology work for the <Highlight>last mile</Highlight>
            </h1>
          </div>
        </section>

        {/* Who we are: the story in a few paragraphs */}
        <section className="bg-white py-20 md:py-24">
          <div className={NARROW}>
            <p className={LABEL}>Who we are</p>
            <div className={`${BODY} space-y-5`}>
              <p>
                Avni is built by Samanvay Foundation, a non-profit technology organisation in Bengaluru. Our vision is to make technology affordable, accessible and practical for the last mile.
              </p>
              <p>
                Before Samanvay, our founding team built Bahmni, an open-source hospital system now used at more than 500 sites. In 2016 we set out to do the same for the people who work outside hospitals: community health workers in villages and slums.
              </p>
              <p>
                That work became Avni. Ten years on, it is a recognised digital public good, used by more than 60 nonprofits across health, water, education, livelihoods and more, and has reached more than 11 million people.
              </p>
            </div>
          </div>
        </section>

        {/* The journey: four eras on one line */}
        <section className="bg-[#F7F6F2] py-20 md:py-24">
          <div className={WIDE}>
            <div className="text-center mb-14">
              <p className={LABEL}>Avni’s journey</p>
              <h2 className={H2}>From one health programme to 60+ nonprofits</h2>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
              {eras.map((era, i) => (
                <li key={era.years} className="relative pl-7 md:pl-0 md:pt-9">
                  {/* the line: down the left on phones, across the top from md */}
                  {i < eras.length - 1 && (
                    <span className="absolute left-[5px] top-2 -bottom-10 w-px md:left-0 md:-right-8 md:top-[5px] md:bottom-auto md:w-auto md:h-px bg-[#E4C9A8]" aria-hidden />
                  )}
                  <span className="absolute left-0 top-1 md:top-0 w-[11px] h-[11px] rotate-45 rounded-[2px] bg-[#EE5A2C]" aria-hidden />
                  <p className="font-anek font-bold text-2xl text-[#EE5A2C] leading-none mb-2">{era.years}</p>
                  <h3 className="font-anek font-bold text-xl text-[#0b2540] mb-4">{era.title}</h3>
                  <ul className="space-y-3">
                    {era.points.map((point, j) => (
                      <li key={j} className="font-noto text-[15px] leading-relaxed text-[#475467]">{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Photos, on their own */}
        <section className="bg-white py-20 md:py-24">
          <div className={WIDE}>
            <div className="text-center mb-12">
              <p className={LABEL}>Along the way</p>
              <h2 className={H2}>The people who made it happen</h2>
            </div>
            <div className="relative aspect-[16/7] rounded-2xl overflow-hidden mb-4">
              <Image src="/img/2025-12-22-avni-in-2025/Mahaballipuram.webp" alt="NGO partners and the Avni team at the third Avni conference" fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
            </div>
            <p className="font-noto text-sm text-[#667085] text-center mb-10">The third Avni conference, Mahabalipuram, 2025</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {photos.map((p) => (
                <figure key={p.src}>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
                    <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 100vw, 370px" className="object-cover" />
                  </div>
                  <figcaption className="font-noto text-sm text-[#667085] text-center">{p.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className={`${BODY} text-center max-w-2xl mx-auto mt-12`}>
              Thank you to every partner, field worker and supporter who has been part of this journey.
            </p>
          </div>
        </section>

        {/* What we do: three columns, no boxes */}
        <section className="bg-[#FFF7EE] py-20 md:py-24">
          <div className={WIDE}>
            <div className="text-center mb-12">
              <p className={LABEL}>What we do</p>
              <h2 className={H2}>Three things, for ten years</h2>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 text-center">
              {work.map((w) => (
                <li key={w.title}>
                  <h3 className="font-anek font-bold text-xl text-[#0b2540] mb-3">{w.title}</h3>
                  <p className="font-noto text-[15px] leading-relaxed text-[#475467]">{w.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Founders and team: one group photo of everyone, then each person */}
        <section className="bg-white py-20 md:py-24">
          <div className={WIDE}>
            <div className="text-center mb-12">
              <p className={LABEL}>Founders and team</p>
              <h2 className={H2}>The people behind Avni</h2>
            </div>
            {teamPhoto && (
              <figure className="mb-14">
                <div className="relative aspect-[16/7] rounded-2xl overflow-hidden mb-4">
                  <Image src={teamPhoto.src} alt={teamPhoto.alt} fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
                </div>
                <figcaption className="font-noto text-sm text-[#667085] text-center">{teamPhoto.caption}</figcaption>
              </figure>
            )}
            {team.length > 0 ? (
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10 text-center">
                {team.map((p) => (
                  <li key={p.name}>
                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-[#F7F6F2]">
                      <Image src={p.photo} alt={p.name} fill sizes="(max-width: 640px) 50vw, 270px" className="object-cover" />
                    </div>
                    <p className="font-anek font-bold text-lg text-[#0b2540]">
                      {p.linkedin ? <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#2a7559]">{p.name}</a> : p.name}
                    </p>
                    <p className="font-noto text-sm text-[#667085]">{p.role}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="max-w-xl mx-auto rounded-xl border border-dashed border-[#D0D5DD] px-6 py-8 text-center font-noto text-[15px] text-[#667085]">
                Team photos, names and roles to be added.
              </p>
            )}
          </div>
        </section>

        {/* Next step */}
        <section className="bg-[#FFF7EE] py-20 md:py-24">
          <div className={NARROW}>
            <h2 className={`${H2} mb-4`}>Be part of the next ten years</h2>
            <p className={`${BODY} mb-8`}>Start with Avni for your programme, or talk to us about what you need.</p>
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
