/**
 * Homepage preview: the UI/UX expert's Framer design (rich-play-307032.framer.app), built with
 * real Avni content. Same order and style as the design (serif headlines, navy and yellow bands,
 * numbered yellow badges, doodles); its stock photos and placeholder numbers are replaced with
 * partner photos from our blog and the real figures. Not linked, not indexed.
 */

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Rufina, Urbanist } from 'next/font/google';
import { ArrowUpRight, Blocks, WifiOff, LineChart, Plus } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ContactForm from '@/components/contact/ContactForm';
import { partners } from '@/data/partners';
import { testimonials } from '@/data/testimonials';
import { faqCategories } from '@/data/faqs';
import { getAllCaseStudies } from '@/lib/markdown';
import { HowAvniWorksCard, QuoteRotator, UseCaseList } from './parts';

const rufina = Rufina({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-rufina' });
const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist' });

export const metadata: Metadata = {
  title: 'Homepage preview (Framer design) | Avni',
  robots: { index: false, follow: false },
};

const NAVY = 'bg-[#24293B]';
const SERIF = 'font-[family-name:var(--font-rufina)]';
const WIDTH = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const BTN = 'inline-flex items-center gap-2 rounded-md bg-[#419371] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#2A6049] transition-colors';
const img = (dir: string, file: string) => `/img/${dir}/${file}`;
const BLOG = '2023-10-04-my-reflections-from-first-Avni-field-visit-after-joining-as-ba';

// The hand-drawn yellow line under a word, as in the design
function Scribble({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute left-0 -bottom-2 w-full h-3 text-[#FECE66]">
        <path d="M3 14 C 60 4, 140 4, 297 9" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Sparkles({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 90" className={className} fill="none" stroke="#3B2A1A" strokeWidth="2">
      <circle cx="18" cy="40" r="16" fill="#FECE66" stroke="none" />
      <path d="M40 30 l5 -14 l5 14 l14 5 l-14 5 l-5 14 l-5 -14 l-14 -5z" />
      <path d="M80 18 l4 -10 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4z" />
      <path d="M92 58 l4 -11 l4 11 l11 4 l-11 4 l-4 11 l-4 -11 l-11 -4z" />
    </svg>
  );
}

function Badge({ n }: { n: number }) {
  return <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-[#FECE66] text-xs text-[#24293B]">{String(n).padStart(2, '0')}</span>;
}

const obstacles = [
  { title: 'Paper registers', text: 'Paper-based data collection is slow, error-prone and hard to scale. Data arrives late or gets lost, and chances to act in time are missed.' },
  { title: 'Generic tools that don’t fit', text: 'Generic data collection tools are hard to fit to a real programme: following the same people over time, planning visits, and reporting to funders take costly custom work.' },
  { title: 'Data that never comes back to the field', text: 'Field workers collect the data, but rarely see it. Without it they can’t tell who needs a visit next.' },
];

const solves = [
  { title: 'No coding needed', text: 'Your team builds forms, visit schedules and rules in a browser. We train you to do it yourself, and help as the programme grows.', icon: Blocks },
  { title: 'Works offline', text: 'Every feature of the field app works offline, in the worker’s own language. Phones sync when they get a signal.', icon: WifiOff },
  { title: 'Beyond data collection', text: 'Avni plans the next visit, flags who is at risk, and shows progress on live dashboards for managers and funders.', icon: LineChart },
];

const steps = [
  { title: 'Let’s talk', text: 'We learn about your programme, your goals and the help you need.' },
  { title: 'Choose your plan', text: 'Set it up yourself, have our team do it, or a mix. Start free.' },
  { title: 'Set up and train', text: 'Forms, visits and reports built for your programme, with hands-on training for your team.' },
  { title: 'Launch', text: 'Your team goes to the field with Avni, and we stay with you as you grow.' },
];

const useCases = [
  { title: 'Case management', text: 'Follow each person or household over months, with visits scheduled for you.', href: '/use-cases/#case-management' },
  { title: 'Cohort based research studies', text: 'Visit the same people round after round, with every record linked, even offline.', href: '/use-cases/#cohort-studies' },
  { title: 'Surveys', text: 'Run surveys across thousands of homes, offline, with skip logic and checks.', href: '/use-cases/#surveys' },
  { title: 'Reporting', text: 'Dashboards for field workers, managers and funders, from the same data.', href: '/use-cases/#reporting' },
  { title: 'Mobile medical units and camps', text: 'Every desk at a camp shares patient records, even with no internet.', href: '/use-cases/#mobile-medical' },
];

const plain = (md: string) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export default async function HomeFramerPreview() {
  // three stories with field photos as covers
  const FEATURED = ['purna-clinic', 'jal-jeevan-mission-arghyam', 'project-potential'];
  const all = await getAllCaseStudies();
  const caseStudies = FEATURED.flatMap(k => all.filter(c => c.slug.toLowerCase().includes(k)).slice(0, 1));
  const faqs = faqCategories.flatMap(c => c.faqs).slice(0, 6);
  const quotes = testimonials.slice(0, 4).map(t => ({ quote: t.quote, by: [t.name, t.role, t.organisation].filter(Boolean).join(', ') }));
  const logos = [...partners, ...partners];

  return (
    <div className={`${rufina.variable} ${urbanist.variable} font-[family-name:var(--font-urbanist)] text-[#24293B]`}>
      <style>{`@keyframes avni-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
      <Header />
      <main className="[&_p]:hyphens-none">
        {/* Hero */}
        <section className="pt-[120px] pb-16 md:pb-24 overflow-hidden">
          <div className={`${WIDTH} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
            <div>
              <h1 className={`${SERIF} text-[44px] sm:text-6xl lg:text-[68px] leading-[1.05] mb-6`}>
                The app for <Scribble>frontline teams</Scribble> at NGOs.
              </h1>
              <p className="text-lg leading-relaxed text-[#55524F] max-w-md mb-8">
                Frontline workers collect data on the phone, even offline. Supervisors see who needs a follow-up. Managers see progress as it happens.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/signup" className={BTN}>Get started <ArrowUpRight size={16} /></Link>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-md border border-[#24293B] px-5 py-3 text-[15px] font-semibold hover:bg-[#24293B] hover:text-white transition-colors">Book a demo</Link>
              </div>
            </div>
            <div className="relative h-[440px] sm:h-[520px]">
              <svg aria-hidden viewBox="0 0 60 40" className="absolute -top-6 right-0 w-14 text-[#FECE66]" stroke="currentColor" strokeWidth="4" strokeLinecap="round"><path d="M10 30 L22 8" /><path d="M34 32 L54 20" /></svg>
              <figure className="absolute right-4 top-0 w-[70%] h-[82%] rounded-xl overflow-hidden shadow-xl">
                <Image src={img('2026-06-16-inside-ashwini-community-healthcare-nilgiris', 'ashwini-6.webp')} alt="A health worker's hands recording a visit in Avni on her phone" fill priority sizes="(max-width: 1024px) 70vw, 400px" className="object-cover" />
              </figure>
              <div className="absolute left-0 bottom-0 w-[52%]">
                <HowAvniWorksCard />
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className={`${NAVY} py-20 md:py-28`}>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <p className={`${SERIF} text-2xl md:text-[34px] leading-snug text-white`}>
              <span className="text-[#FECE66] text-5xl leading-none align-top mr-2">“</span>
              Our mission is to make technology <u className="decoration-[#FECE66] underline-offset-4 text-[#FECE66]">affordable</u>, <u className="decoration-[#FECE66] underline-offset-4 text-[#FECE66]">accessible</u> and <u className="decoration-[#FECE66] underline-offset-4 text-[#FECE66]">practical</u> for the last mile, so every field worker can give better service to the people they serve.”
            </p>
          </div>
        </section>

        {/* Trusted by */}
        <section className="py-16 md:py-20 overflow-hidden">
          <div className="relative text-center mb-10">
            <h2 className={`${SERIF} inline-block text-4xl md:text-5xl`}>Trusted by 70+ NGOs</h2>
            <Sparkles className="hidden sm:block absolute left-1/2 ml-44 -top-10 w-28" />
          </div>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <ul className="flex w-max gap-14 items-center animate-[avni-marquee_60s_linear_infinite]">
              {logos.map((p, i) => (
                <li key={`${p.name}-${i}`} className="relative h-14 w-36 flex-shrink-0">
                  <Image src={p.logo} alt={i < partners.length ? p.name : ''} fill sizes="144px" className="object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Testimonial band */}
        <section className="bg-[#FECE66] py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="relative mx-auto mb-8 w-28 h-28">
              <svg viewBox="0 0 120 120" className="absolute inset-0 animate-[spin_30s_linear_infinite]" aria-hidden>
                <defs><path id="ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
                <text fontSize="9.5" letterSpacing="1.6" fill="#24293B" fontFamily="var(--font-urbanist)"><textPath href="#ring">RECORD · FOLLOW UP · MEASURE · ACT ·</textPath></text>
              </svg>
              <span className="absolute inset-[30px] rounded-full bg-white flex items-center justify-center">
                <Image src="/logos/avni-logo.webp" alt="" width={34} height={34} />
              </span>
            </div>
            <QuoteRotator quotes={quotes} />
          </div>
        </section>

        {/* About, with the numbers */}
        <section className="py-20 md:py-28">
          <div className={`${WIDTH} grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-12 items-center`}>
            <figure className="relative aspect-[4/5] max-w-md rounded-lg overflow-hidden">
              <Image src={img(BLOG, 'arogya_saheli_remote_village_visit.webp')} alt="An Arogya Saheli walking to a remote village for her visits" fill sizes="(max-width: 768px) 90vw, 420px" className="object-cover" />
            </figure>
            <div>
              <p className="text-[15px] leading-relaxed text-[#55524F] mb-8 max-w-lg">
                For ten years, frontline workers have used Avni for their field work, and the insights from it drive better decisions and lasting change. Across health, education, water, livelihoods, social protection and more, Avni supports more than 70 NGOs, reaching millions of people and strengthening the systems that serve them.
              </p>
              <dl className="flex flex-wrap gap-y-6 mb-8">
                {[['11.1M', 'People served'], ['10k+', 'Active users'], ['70+', 'NGOs']].map(([v, l], i) => (
                  <div key={l} className={`pr-8 mr-8 ${i < 2 ? 'border-r border-[#D7C9B7]' : ''}`}>
                    <dt className={`${SERIF} text-3xl md:text-4xl`}>{v}</dt>
                    <dd className="text-xs uppercase tracking-wide text-[#55524F] mt-1">{l}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/about/" className={BTN}>Our story <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </section>

        {/* Obstacles */}
        <section className="pb-20 md:pb-28">
          <div className={WIDTH}>
            <h2 className={`${SERIF} text-4xl md:text-5xl text-center max-w-3xl mx-auto mb-12`}>The obstacles most NGOs face, that we solve</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <figure className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image src={img('2024-09-17-My-First-Field-Visit-to-Harsha-Trust-Seeing-Avni’s-Impact-in-Action', 'APF_Blog_3-face-blurred.webp')} alt="A child being measured during a home visit by a Harsha Trust health worker" fill sizes="(max-width: 768px) 90vw, 540px" className="object-cover" />
              </figure>
              <ol className="border-t border-[#D7C9B7]">
                {obstacles.map((o, i) => (
                  <li key={o.title} className="flex gap-4 py-6 border-b border-[#D7C9B7]">
                    <Badge n={i + 1} />
                    <div>
                      <h3 className={`${SERIF} text-xl mb-2`}>{o.title}</h3>
                      <p className="text-[15px] leading-relaxed text-[#55524F]">{o.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* How Avni solves them */}
        <section className="pb-20 md:pb-28">
          <div className={WIDTH}>
            <h2 className={`${SERIF} text-4xl md:text-5xl text-center mb-12`}>How Avni solves these problems</h2>
            <div className="relative h-[260px] md:h-[360px] rounded-t-xl overflow-hidden">
              <Image src={img('2024-11-27-Project-Potential-Bihar-Health-Access-Digitisation-Case-study', 'community.webp')} alt="Villagers in Kishanganj, Bihar, holding the health cards they registered for through Avni" fill sizes="1152px" className="object-cover object-[center_35%]" />
            </div>
            <div className="relative -mt-16 md:-mt-20 mx-3 md:mx-0 rounded-xl bg-[#F6F1EC] p-4 md:p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {solves.map(({ title, text, icon: Icon }, i) => (
                <div key={title} className="rounded-lg bg-white border border-[#E8DDD0] p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className={`${SERIF} text-2xl leading-tight`}>{title}</h3>
                    <Badge n={i + 1} />
                  </div>
                  <Icon size={44} strokeWidth={1.2} className="mb-6 text-[#24293B]" />
                  <p className="text-[15px] leading-relaxed text-[#55524F]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Go digital */}
        <section className={`${NAVY} py-20 md:py-24 text-white`}>
          <div className={WIDTH}>
            <h2 className={`${SERIF} text-4xl md:text-5xl text-center mb-14`}>Go <span className="text-[#FECE66]">digital</span> in four steps</h2>
            <ol className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className={`${SERIF} mx-auto mb-5 flex items-center justify-center w-14 h-14 rounded-full bg-[#FECE66] text-2xl text-[#24293B]`}>{i + 1}</span>
                  <h3 className={`${SERIF} text-xl mb-2`}>{s.title}</h3>
                  <p className="text-sm leading-relaxed text-white/75 max-w-[230px] mx-auto">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="text-center mt-12"><Link href="/contact" className={BTN}>Book a demo <ArrowUpRight size={16} /></Link></div>
          </div>
        </section>

        {/* Use cases */}
        <section className="py-20 md:py-28">
          <div className={WIDTH}>
            <p className={`${SERIF} text-3xl md:text-[40px] leading-snug text-center text-[#2A6049] max-w-3xl mx-auto mb-14`}>
              <span className="text-5xl leading-none align-top mr-1">“</span>Avni supports community programmes of every kind, to deliver better services where they’re needed most.”
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <UseCaseList items={useCases} />
              <div className="flex justify-center rounded-xl bg-[#F6F1EC] py-8">
                <div className="w-[230px] rounded-[30px] bg-[#24293B] p-2 shadow-xl">
                  <div className="relative aspect-[400/638] rounded-[24px] overflow-hidden bg-white">
                    <video src="/img/home/individual-dashboard-child.mp4" aria-label="A child's record in the Avni app, with growth and visits over time" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section className="pb-20 md:pb-28">
          <div className={WIDTH}>
            <h2 className={`${SERIF} text-4xl md:text-5xl text-center mb-12`}>Stories from the field</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {caseStudies.map(cs => (
                <article key={cs.slug} className="flex flex-col rounded-lg border border-[#E8DDD0] p-5">
                  <div className="relative aspect-[4/3] rounded-md overflow-hidden mb-5">
                    <Image src={cs.frontmatter.image as string} alt="" fill sizes="(max-width: 768px) 90vw, 340px" className="object-cover" />
                  </div>
                  <h3 className={`${SERIF} text-xl leading-snug mb-5`}>{cs.frontmatter.title}</h3>
                  <Link href={`/resources/case-studies/${cs.slug}/`} className="mt-auto self-start inline-flex items-center gap-2 rounded-md bg-[#24293B] px-4 py-2 text-sm text-white hover:bg-black">Read <ArrowUpRight size={14} /></Link>
                </article>
              ))}
            </div>
            <div className="text-center mt-10"><Link href="/resources/case-studies/" className={BTN}>All case studies <ArrowUpRight size={16} /></Link></div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-20 md:pb-28">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className={`${SERIF} text-4xl md:text-5xl text-center mb-10`}>Frequently asked questions</h2>
            <div className="space-y-2">
              {faqs.map((f, i) => (
                <details key={f.question} open={i === 0} className="group rounded-md open:bg-[#F8EADB] px-4 py-3">
                  <summary className="flex items-center gap-3 cursor-pointer list-none font-semibold text-[15px]">
                    <Plus size={16} className="flex-shrink-0 transition-transform group-open:rotate-45" /> {f.question}
                  </summary>
                  <p className="mt-3 ml-7 text-sm leading-relaxed text-[#55524F]">{plain(f.answer)}</p>
                </details>
              ))}
            </div>
            <p className="text-center mt-8"><Link href="/resources/faq/" className="font-semibold text-[#2A6049] hover:underline">All questions</Link></p>
          </div>
        </section>

        {/* Get in touch */}
        <section className="bg-[#F6F1EC] py-16 md:py-24">
          <div className={`${WIDTH} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
            <figure className="relative aspect-[4/5] max-w-md rounded-lg overflow-hidden">
              <Image src={img('2025-05-02-ihmp-strengthening-adolescent-health', 'I2.webp')} alt="Adolescent girls at an IHMP session" fill sizes="(max-width: 1024px) 90vw, 420px" className="object-cover" />
            </figure>
            <div>
              <h2 className={`${SERIF} text-5xl md:text-[56px] leading-[1.05] mb-8`}>Get in touch with us</h2>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
