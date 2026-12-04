/**
 * Homepage preview B (not linked, not indexed)
 * Built from a review of ODK, Dimagi, Medic, Wati and DHIS2, and the Avni positioning notes
 * ("managing field programmes", a clear product promise, a credible path to adoption):
 * a centred promise over a stage of real Avni screens (design, collect, see), the six things a
 * field programme needs, proof, three ways to start, and one call to action.
 * Real screens and photos only. One brand green, warm neutrals, sentence-case headings.
 */

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BarChart3, CalendarCheck, Check, ListChecks, Plug, UsersRound, WifiOff, LucideIcon } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BookDemoLink from '@/components/ui/BookDemoLink';
import FadeIn from '@/components/ui/FadeIn';
import Highlight from '@/components/ui/Highlight';
import PreviewNote from '@/components/preview/PreviewNote';
import { getAllCaseStudies } from '@/lib/markdown';
import { testimonials } from '@/data/testimonials';
import { partners } from '@/data';

export const metadata: Metadata = {
  title: 'Homepage preview B | Avni',
  robots: { index: false, follow: false },
};

const WIDTH = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const EYEBROW = 'font-noto text-sm font-semibold text-[#2a7559] mb-3';
const H2 = 'font-anek font-semibold text-3xl md:text-[42px] leading-[1.1] text-[#0b2540]';
const LINK = 'inline-flex items-center gap-1.5 font-noto text-[15px] font-semibold text-[#2a7559] hover:text-[#1f5a43]';
const PRIMARY = 'inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#2a7559] text-white font-noto text-[15px] font-semibold hover:bg-[#1f5a43] transition-colors';
const SECONDARY = 'inline-flex items-center justify-center h-12 px-6 rounded-full border border-[#D0D5DD] bg-white text-[#0b2540] font-noto text-[15px] font-semibold hover:border-[#2a7559] hover:text-[#2a7559] transition-colors';

function Browser({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="w-full rounded-xl bg-white shadow-[0_12px_40px_rgba(11,37,64,0.12)] overflow-hidden border border-[#E4E7EC]">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#F5F6F8] border-b border-[#EAECF0]">
        <span className="w-2 h-2 rounded-full bg-[#D0D5DD]" /><span className="w-2 h-2 rounded-full bg-[#D0D5DD]" /><span className="w-2 h-2 rounded-full bg-[#D0D5DD]" />
        <span className="ml-2 font-noto text-[11px] text-[#98A2B3]">{label}</span>
      </div>
      {children}
    </div>
  );
}

function StageLabel({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center justify-center gap-2 mt-5 font-noto text-sm font-semibold text-[#0b2540]">
      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#2a7559] text-white text-xs">{n}</span>
      {children}
    </p>
  );
}

const capabilities: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ListChecks, title: 'Guided forms', text: 'Skip logic, validations and calculations, so data is right the first time.' },
  { icon: WifiOff, title: 'Works offline', text: 'Built for places with patchy or no internet. Phones sync when they can.' },
  { icon: UsersRound, title: 'Follow every person', text: 'Individuals, households and groups, each with their full history over the years.' },
  { icon: CalendarCheck, title: 'Visits planned for you', text: 'Avni schedules the next visit from your rules and shows who is due or overdue.' },
  { icon: BarChart3, title: 'Dashboards and exports', text: 'Live numbers for every level of the team, and the full data whenever you need it.' },
  { icon: Plug, title: 'Connects to your tools', text: 'WhatsApp through Glific or Wati, calls and SMS through Exotel, hospital records in Bahmni.' },
];

const numbers = [
  { value: '11.1M', label: 'people served' },
  { value: '70+', label: 'NGOs use Avni' },
  { value: '26 of 27', label: 'partners renewed in 2025' },
  { value: '10 years', label: 'building with NGOs' },
];

// The three plans on the Pricing page, from doing it yourself to having it built for you
const paths = [
  {
    step: 'Self-Service',
    title: 'Build it yourself',
    text: 'Create your app on the free plan, with help from the Avni community. Your first month of hosting is free.',
    cta: 'Get started',
    href: '/signup',
  },
  {
    step: 'Assisted Self-Service',
    title: 'Build it with our training',
    text: '12 hours of live, hands-on training for your team, then 8 hours of expert help as you set up.',
    cta: 'See the plan',
    href: '/pricing',
  },
  {
    step: 'Avni Managed',
    title: 'Have us build it for you',
    text: 'We set Avni up for your programme, move your existing data, and train your trainers to roll it out.',
    cta: 'Talk to us',
    href: '/contact',
  },
];

// Partners at work, one photo for each kind of programme, all from visits written up on the blog
const atWork = [
  { src: '/img/how-avni-has-become-pillar-of-community-MIS-at-ASHWINI/ASHWINI_Community_Pro_1.webp', alt: 'A health worker checks a child at the doorway of a thatched home', sector: 'Health', where: 'Ashwini, Gudalur' },
  { src: '/img/2024-11-11-jal-jeevan-mission-arghyam/1.webp', alt: 'Villagers gathered for a meeting in front of a house', sector: 'Water', where: 'Jal Jeevan Mission, with Arghyam' },
  { src: '/img/2025-05-02-ihmp-strengthening-adolescent-health/I2.webp', alt: 'Adolescent girls at a session with a tablet', sector: 'Adolescents', where: 'IHMP' },
  { src: '/img/2026-07-20-visiting-khelmel-raigarh/khelmel-4.webp', alt: 'Children playing on a village ground', sector: 'Sports', where: 'Khelmel, Raigarh' },
  { src: '/img/2026-08-06-udgam-handicrafts-mumbai/udgam-6.webp', alt: 'A register and a phone side by side as records move to Avni', sector: 'Livelihoods', where: 'Udgam, Mumbai' },
];

const FEATURED_SECTORS = ['Healthcare', 'Water & Sanitation', 'Education'];

export default async function HomePreviewB() {
  const caseStudies = await getAllCaseStudies(); // newest first
  const featured = FEATURED_SECTORS.flatMap(sector => {
    const cs = caseStudies.find(c => c.frontmatter.sector === sector && c.frontmatter.image);
    return cs ? [{ sector, title: cs.frontmatter.title, image: cs.frontmatter.image as string, href: `/resources/case-studies/${cs.slug}/` }] : [];
  });
  const quote = testimonials.find(t => t.photos?.length) ?? testimonials[0];
  const logos = partners.slice(0, 12);

  return (
    <>
      <Header />
      <main className="[&_p]:hyphens-none">
        {/* Hero: the promise, then partners at work in five kinds of programme */}
        <section className="bg-white pt-[112px] lg:pt-[124px] pb-14 md:pb-20">
          <div className={`relative ${WIDTH} text-center`}>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#D6E6DD] bg-[#F3F8F5] px-4 py-1.5 font-noto text-[13px] font-semibold text-[#2a7559] mb-6">
              Open source · Made in India for NGOs
            </p>
            <h1 className="font-anek text-[33px] sm:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.01em] text-[#0b2540] mb-6">
              <span className="font-light">Every visit </span><span className="font-semibold whitespace-nowrap"><Highlight>recorded.</Highlight></span><br />
              <span className="font-light">Every person </span><span className="font-semibold whitespace-nowrap"><Highlight>followed up.</Highlight></span><br />
              <span className="font-light">Every programme </span><span className="font-semibold whitespace-nowrap"><Highlight>measured.</Highlight></span>
            </h1>
            <p className="font-noto text-lg md:text-xl leading-relaxed text-[#475467] max-w-2xl mx-auto mb-7">
              Avni is the app NGO frontline teams use to run field programmes: collect data on the phone, even offline, follow up each person over time, and see progress live.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 mb-5">
              <Link href="/signup" className={PRIMARY}>Get started <ArrowRight size={16} /></Link>
              <BookDemoLink className={SECONDARY}>Book a demo</BookDemoLink>
            </div>
            <p className="font-noto text-sm text-[#667085] mb-10">Free plan to start · Works offline · No coding needed</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              {atWork.map(({ src, alt, sector, where }, i) => (
                <li key={sector} className={`snap-start flex-shrink-0 w-[68%] sm:w-[40%] lg:w-auto ${i % 2 ? 'lg:mt-8' : ''}`}>
                  <figure>
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                      <Image src={src} alt={alt} fill priority={i < 3} sizes="(max-width: 640px) 68vw, (max-width: 1024px) 40vw, 240px" className="object-cover" />
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 font-noto text-xs font-semibold text-[#0b2540]">{sector}</span>
                    </div>
                    <figcaption className="mt-2 font-noto text-xs text-[#667085]">{where}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Partners */}
        <section className="bg-white py-12 md:py-14 border-b border-[#EFEDE8]">
          <div className={WIDTH}>
            <p className="text-center font-noto text-[15px] text-[#475467] mb-8">Trusted by <span className="font-semibold text-[#0b2540]">70+ NGOs</span> across India</p>
            <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-6 items-center">
              {logos.map(p => (
                <li key={p.name} className="relative h-12">
                  <Image src={p.logo} alt={p.name} fill sizes="140px" className="object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works: real screens, in the order the work happens */}
        <section className="bg-gradient-to-b from-white to-[#EEF5F1] pt-16 md:pt-24">
          <div className={`${WIDTH} text-center`}>
            <p className={EYEBROW}>How it works</p>
            <h2 className={`${H2} mb-12`}>One app, from the first form to the funder report</h2>
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-10 md:gap-8 items-end pb-14 md:pb-20">
              <FadeIn className="hidden md:block">
                <Browser label="App Designer">
                  <div className="relative aspect-[1140/560]">
                    <Image src="/img/home/form-designer.webp" alt="The Avni form designer: a form, its sections and a question with its answers" fill sizes="(max-width: 768px) 90vw, 420px" className="object-cover object-left-top" />
                  </div>
                </Browser>
                <StageLabel n={1}>Design your forms</StageLabel>
              </FadeIn>
              <FadeIn delay={120}>
                <div className="mx-auto w-[200px] rounded-[32px] bg-[#0b2540] p-2 shadow-[0_20px_50px_rgba(11,37,64,0.25)]">
                  <div className="relative aspect-[400/638] rounded-[25px] overflow-hidden bg-white">
                    <video src="/img/home/offline-dashboard.mp4" aria-label="The Avni field app on a phone, used offline" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                </div>
                <StageLabel n={2}>Collect in the field</StageLabel>
              </FadeIn>
              <FadeIn delay={240} className="hidden md:block">
                <Browser label="Reports">
                  <Image src="/img/2026-05-05-purna-clinic-tide-trust-dangs/encounters-growth-graph.webp" alt="Monthly visits recorded at Purna Clinic in Avni, growing month on month" width={1288} height={444} className="w-full h-auto px-3 py-4" />
                </Browser>
                <StageLabel n={3}>See progress</StageLabel>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* What a field programme needs */}
        <section className="bg-white py-16 md:py-24">
          <div className={WIDTH}>
            <div className="max-w-2xl mb-12">
              <p className={EYEBROW}>Built for field programmes</p>
              <h2 className={H2}>Everything your field programme needs, in one app</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
              {capabilities.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#EEF5F1] text-[#2a7559] mb-4"><Icon size={22} /></span>
                  <h3 className="font-anek font-semibold text-xl text-[#0b2540] mb-1.5">{title}</h3>
                  <p className="font-noto text-[15px] leading-relaxed text-[#475467]">{text}</p>
                </div>
              ))}
            </div>
            <Link href="/features" className={`${LINK} mt-10`}>See all features <ArrowRight size={16} /></Link>
          </div>
        </section>

        {/* Proof */}
        <section className="bg-[#F7F6F2] py-16 md:py-24">
          <div className={WIDTH}>
            <div className="max-w-2xl mb-10">
              <p className={EYEBROW}>In the field</p>
              <h2 className={H2}>Used for health, education, water, livelihoods and more</h2>
            </div>
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 mb-14">
              {numbers.map(({ value, label }) => (
                <div key={label} className="lg:border-l lg:first:border-l-0 border-[#E2DFD8] lg:pl-8 lg:first:pl-0">
                  <dt className="font-anek font-semibold text-4xl md:text-5xl text-[#0b2540]">{value}</dt>
                  <dd className="font-noto text-[15px] text-[#475467] mt-1">{label}</dd>
                </div>
              ))}
            </dl>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
              {featured.map(({ sector, title, image, href }) => (
                <Link key={href} href={href} className="group flex flex-col rounded-2xl bg-white overflow-hidden border border-[#EAE7E0] hover:shadow-lg transition-shadow">
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image src={image} alt="" fill sizes="(max-width: 768px) 90vw, 360px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-6">
                    <p className="font-noto text-sm font-semibold text-[#2a7559] mb-1">{sector}</p>
                    <h3 className="font-anek font-semibold text-lg leading-snug text-[#0b2540]">{title}</h3>
                  </div>
                </Link>
              ))}
            </div>
            <figure className="grid grid-cols-1 md:grid-cols-[auto_minmax(0,1fr)] gap-6 md:gap-10 items-center rounded-3xl bg-white border border-[#EAE7E0] p-8 md:p-12">
              <div className="flex -space-x-4">
                {(quote.photos ?? []).map(p => (
                  <span key={p} className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-white">
                    <Image src={p} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                ))}
              </div>
              <div>
                <blockquote className="font-anek text-2xl md:text-[28px] leading-snug text-[#0b2540] mb-4">“{quote.quote}”</blockquote>
                <figcaption className="font-noto text-[15px] text-[#475467]">
                  <span className="font-semibold text-[#0b2540]">{quote.name}</span>, {quote.role ? `${quote.role}, ` : ''}{quote.organisation}
                </figcaption>
              </div>
            </figure>
            <Link href="/resources/case-studies" className={`${LINK} mt-8`}>All case studies <ArrowRight size={16} /></Link>
          </div>
        </section>

        {/* Ways to start */}
        <section className="bg-white py-16 md:py-24">
          <div className={WIDTH}>
            <div className="max-w-2xl mb-12">
              <p className={EYEBROW}>Getting started</p>
              <h2 className={H2}>Three ways to get started</h2>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {paths.map(({ step, title, text, cta, href }, i) => (
                <li key={title} className="flex flex-col rounded-2xl border border-[#E4E7EC] p-7">
                  <p className="font-noto text-sm font-semibold text-[#2a7559] mb-4">{String(i + 1).padStart(2, '0')} · {step}</p>
                  <h3 className="font-anek font-semibold text-2xl text-[#0b2540] mb-2">{title}</h3>
                  <p className="font-noto text-[15px] leading-relaxed text-[#475467] mb-6">{text}</p>
                  <Link href={href} className={`${LINK} mt-auto`}>{cta} <ArrowRight size={16} /></Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* One clear call to action */}
        <section className="bg-white pb-16 md:pb-24">
          <div className={WIDTH}>
            <div className="rounded-3xl bg-[#EEF5F1] px-8 py-12 md:px-14 md:py-16 text-center">
              <h2 className="font-anek font-semibold text-3xl md:text-[42px] leading-tight text-[#0b2540] mb-4">See how Avni fits your programme</h2>
              <p className="font-noto text-[17px] leading-relaxed text-[#475467] max-w-xl mx-auto mb-8">Start free, or talk to us and we will show you Avni with an example close to your work.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Link href="/signup" className={PRIMARY}>Get started <ArrowRight size={16} /></Link>
                <BookDemoLink className={SECONDARY}>Book a demo</BookDemoLink>
              </div>
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 font-noto text-sm text-[#475467]">
                {['Open source', 'Works offline', 'Support from a team in India'].map(t => (
                  <li key={t} className="flex items-center gap-1.5"><Check size={15} className="text-[#2a7559]" /> {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PreviewNote name="Preview B (recommended)" idea="Leads with the promise for all three roles and partners at work in five kinds of programme, then real Avni screens in the order the work happens, proof, and three ways to start." />
    </>
  );
}
