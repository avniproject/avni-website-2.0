/**
 * Homepage preview A (not linked, not indexed)
 * A calmer, product-led homepage to compare with the current one: who Avni is for, how it works
 * (real screens only), proof from case studies and partners, then one clear call to action.
 * One brand colour plus neutrals, sentence-case headings, the same width and spacing throughout.
 */

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TrustedBy from '@/components/sections/TrustedBy';
import BookDemoLink from '@/components/ui/BookDemoLink';
import FadeIn from '@/components/ui/FadeIn';
import Highlight from '@/components/ui/Highlight';
import PreviewNote from '@/components/preview/PreviewNote';
import { getAllCaseStudies } from '@/lib/markdown';
import { testimonials } from '@/data/testimonials';

export const metadata: Metadata = {
  title: 'Homepage preview A | Avni',
  robots: { index: false, follow: false },
};

const WIDTH = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const EYEBROW = 'font-noto text-sm font-semibold text-[#2a7559] mb-3';
const H2 = 'font-anek font-bold text-3xl md:text-[40px] leading-tight text-[#0b2540]';

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#2a7559] text-white font-noto text-[15px] font-semibold hover:bg-[#1f5a43] transition-colors">
      {children}
    </Link>
  );
}

const demoButton = 'inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#D0D5DD] bg-white text-[#0b2540] font-noto text-[15px] font-semibold hover:border-[#2a7559] hover:text-[#2a7559] transition-colors';

function BrowserFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="w-full rounded-xl bg-white shadow-lg overflow-hidden border border-[#EAECF0]">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#F2F4F7] border-b border-[#EAECF0]">
        <span className="w-2 h-2 rounded-full bg-[#D0D5DD]" /><span className="w-2 h-2 rounded-full bg-[#D0D5DD]" /><span className="w-2 h-2 rounded-full bg-[#D0D5DD]" />
        <span className="ml-2 font-noto text-[11px] text-[#98A2B3]">{label}</span>
      </div>
      {children}
    </div>
  );
}

// How it works: three steps, each with a real Avni screen
const steps = [
  {
    title: 'Design your programme',
    text: 'Build forms, visit schedules and rules in the browser. No coding, and we train your team.',
    visual: (
      <BrowserFrame label="App Designer">
        <div className="relative aspect-[1140/560]">
          <Image src="/img/home/form-designer.webp" alt="The Avni form designer, editing a question and its answers" fill sizes="340px" className="object-cover object-left-top" />
        </div>
      </BrowserFrame>
    ),
  },
  {
    title: 'Work in the field',
    text: 'Frontline workers register people and record each visit on their phone, with or without internet.',
    visual: (
      <div className="w-[150px] rounded-[26px] bg-[#0b2540] p-1.5 shadow-lg">
        <div className="relative aspect-[400/638] rounded-[20px] overflow-hidden bg-white">
          <video src="/img/home/offline-dashboard.mp4" aria-label="The Avni field app on a phone, working offline" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>
    ),
  },
  {
    title: 'See progress',
    text: 'Data reaches your dashboards as phones sync. Download it any time for reports and funders.',
    visual: (
      <BrowserFrame label="Reports">
        <Image src="/img/2026-05-05-purna-clinic-tide-trust-dangs/encounters-growth-graph.webp" alt="Monthly visits recorded at Purna Clinic in Avni, growing month on month" width={1288} height={444} className="w-full h-auto p-2" />
      </BrowserFrame>
    ),
  },
];

const reasons = [
  { title: 'Open source, no licence fee', text: 'Pay only for help and hosting, if you need them.' },
  { title: 'Works offline', text: 'Built for villages and slums with patchy or no internet.' },
  { title: 'Your team runs it', text: 'Change forms and rules yourself as the programme grows.' },
  { title: 'A team that visits the field', text: 'An India-based team in your time zone.' },
];

const numbers = [
  { value: '11.1M', label: 'people served' },
  { value: '60+', label: 'NGOs use Avni' },
  { value: '26 of 27', label: 'partners renewed in 2025' },
  { value: '10 years', label: 'of building with NGOs' },
];

const FEATURED_SECTORS = ['Healthcare', 'Water & Sanitation', 'Education'];

export default async function HomePreviewA() {
  const caseStudies = await getAllCaseStudies(); // newest first
  const featured = FEATURED_SECTORS.flatMap(sector => {
    const cs = caseStudies.find(c => c.frontmatter.sector === sector && c.frontmatter.image);
    return cs ? [{ sector, title: cs.frontmatter.title, image: cs.frontmatter.image as string, href: `/resources/case-studies/${cs.slug}/` }] : [];
  });
  const quotes = testimonials.slice(0, 3);

  return (
    <>
      <Header />
      <main className="[&_p]:hyphens-none">
        {/* Hero: frontline workers themselves, full width, with who Avni is for on top */}
        <section className="relative mt-[72px] md:min-h-[640px] lg:min-h-[680px] flex items-end md:items-center overflow-hidden bg-[#1c1917]">
          {/* On phones the photo sits above the words and fades into the dark band; from md up the words sit on it */}
          <div className="absolute inset-x-0 top-0 h-[340px] md:h-auto md:inset-0">
            <Image src="/img/2023-10-04-my-reflections-from-first-Avni-field-visit-after-joining-as-ba/dharampur_arogya_saheli.webp" alt="A room full of Arogya Sahelis, community health workers, raising their hands at a meeting" fill priority sizes="100vw" className="object-cover object-[65%_60%] md:object-[70%_center]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-[#1c1917] md:bg-gradient-to-r md:from-black/80 md:via-black/50 md:to-black/0" aria-hidden="true" />
          </div>
          <div className={`relative ${WIDTH} w-full pt-[290px] pb-12 md:py-20`}>
            <div className="max-w-xl">
              <p className="font-noto text-sm font-semibold text-white/85 mb-3">Open source · For NGOs and their frontline teams</p>
              <h1 className="font-anek font-bold text-4xl sm:text-5xl lg:text-[60px] leading-[1.05] text-white mb-5 md:w-[min(680px,90vw)]">
                The app for <Highlight variant="underline">frontline teams</Highlight> at NGOs
              </h1>
              <p className="font-noto text-lg leading-relaxed text-white/90 mb-8">
                Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <PrimaryButton href="/signup">Get started <ArrowRight size={16} /></PrimaryButton>
                <BookDemoLink className={demoButton}>Book a demo</BookDemoLink>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-noto text-sm text-white/90">
                {['Free plan to start', 'Works offline', 'Used by 60+ NGOs'].map(t => (
                  <li key={t} className="flex items-center gap-1.5"><Check size={16} className="text-[#FFD84D]" /> {t}</li>
                ))}
              </ul>
              <p className="font-noto text-xs text-white/70 mt-10">Arogya Sahelis at their monthly meeting · Dharampur, Gujarat</p>
            </div>
          </div>
        </section>

        <TrustedBy />

        {/* How it works */}
        <section className="bg-[#F8F7F4] py-16 md:py-24">
          <div className={WIDTH}>
            <div className="max-w-2xl mb-12">
              <p className={EYEBROW}>How it works</p>
              <h2 className={H2}>From the first form to the funder report, <Highlight>in one app</Highlight></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((step, i) => (
                <FadeIn key={step.title} delay={i * 100}>
                  <div className="h-full flex flex-col rounded-2xl bg-white border border-[#EAECF0] overflow-hidden">
                    <div className="flex items-center justify-center h-64 px-6 bg-[#EEF4F1]">{step.visual}</div>
                    <div className="p-6">
                      <p className="font-noto text-sm font-semibold text-[#2a7559] mb-1">Step {i + 1}</p>
                      <h3 className="font-anek font-bold text-xl text-[#0b2540] mb-2">{step.title}</h3>
                      <p className="font-noto text-[15px] leading-relaxed text-[#475467]">{step.text}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <Link href="/features" className="inline-flex items-center gap-1.5 mt-8 font-noto text-[15px] font-semibold text-[#2a7559] hover:text-[#1f5a43]">
              See all features <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* Proof: case studies across sectors */}
        <section className="bg-white py-16 md:py-24">
          <div className={WIDTH}>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className={EYEBROW}>In the field</p>
                <h2 className={H2}>Used for health, education, water, livelihoods and more</h2>
              </div>
              <Link href="/resources/case-studies" className="inline-flex items-center gap-1.5 font-noto text-[15px] font-semibold text-[#2a7559] hover:text-[#1f5a43] whitespace-nowrap">
                All case studies <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map(({ sector, title, image, href }) => (
                <Link key={href} href={href} className="group block">
                  <div className="relative aspect-[3/2] rounded-2xl overflow-hidden mb-4">
                    <Image src={image} alt="" fill sizes="(max-width: 768px) 90vw, 360px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <p className="font-noto text-sm font-semibold text-[#2a7559] mb-1">{sector}</p>
                  <h3 className="font-anek font-bold text-xl leading-snug text-[#0b2540] group-hover:text-[#2a7559] transition-colors">{title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why NGOs choose Avni, with the numbers */}
        <section className="bg-[#F8F7F4] py-16 md:py-24">
          <div className={WIDTH}>
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 border-b border-[#E4E2DC] pb-12 mb-12">
              {numbers.map(({ value, label }) => (
                <div key={label} className="lg:border-l lg:first:border-l-0 border-[#E4E2DC] lg:pl-8 lg:first:pl-0">
                  <dt className="font-anek font-bold text-4xl md:text-5xl text-[#0b2540]">{value}</dt>
                  <dd className="font-noto text-[15px] text-[#475467] mt-1">{label}</dd>
                </div>
              ))}
            </dl>
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10">
              <div>
                <p className={EYEBROW}>Why NGOs choose Avni</p>
                <h2 className={H2}>Built for non-profits, by people who work with them</h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
                {reasons.map(({ title, text }) => (
                  <li key={title} className="flex gap-3">
                    <span className="flex-shrink-0 mt-1 flex items-center justify-center w-6 h-6 rounded-full bg-[#2a7559] text-white"><Check size={14} strokeWidth={3} /></span>
                    <div>
                      <h3 className="font-anek font-bold text-lg text-[#0b2540]">{title}</h3>
                      <p className="font-noto text-[15px] leading-relaxed text-[#475467]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Partners in their own words */}
        <section className="bg-white py-16 md:py-24">
          <div className={WIDTH}>
            <div className="max-w-2xl mb-10">
              <p className={EYEBROW}>Partners in their own words</p>
              <h2 className={H2}>What NGO teams say about Avni</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quotes.map(t => (
                <figure key={t.id} className="flex flex-col rounded-2xl border border-[#EAECF0] p-7">
                  <blockquote className="font-noto text-[16px] leading-relaxed text-[#344054] mb-6">“{t.quote}”</blockquote>
                  <figcaption className="mt-auto flex items-center gap-3">
                    {t.photos?.length ? (
                      <span className="flex -space-x-3">
                        {t.photos.map(p => (
                          <span key={p} className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-white">
                            <Image src={p} alt="" fill sizes="44px" className="object-cover" />
                          </span>
                        ))}
                      </span>
                    ) : t.logo ? (
                      <span className="relative w-11 h-11 flex-shrink-0">
                        <Image src={t.logo} alt="" fill sizes="44px" className="object-contain" />
                      </span>
                    ) : null}
                    <span>
                      <span className="block font-noto text-[15px] font-semibold text-[#0b2540]">{t.name}</span>
                      <span className="block font-noto text-sm text-[#667085]">{t.role ? `${t.role}, ` : ''}{t.organisation}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* One clear call to action */}
        <section className="bg-white pb-16 md:pb-24">
          <div className={WIDTH}>
            <div className="rounded-3xl bg-[#EEF4F1] px-8 py-12 md:px-14 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="font-anek font-bold text-3xl md:text-4xl leading-tight text-[#0b2540] mb-3">See how Avni fits your programme</h2>
                <p className="font-noto text-[17px] leading-relaxed text-[#475467]">Start free, or talk to us about your programme and we will show you Avni with an example close to your work.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <PrimaryButton href="/signup">Get started <ArrowRight size={16} /></PrimaryButton>
                <BookDemoLink className={demoButton}>Book a demo</BookDemoLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PreviewNote name="Preview A" idea="Opens on frontline workers themselves, full width, with who Avni is for on top; then how it works with real screens." />
    </>
  );
}
