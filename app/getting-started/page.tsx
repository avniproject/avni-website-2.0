/**
 * Getting Started Page
 * Where every "Get started" leads before sign-up: the three ways to start (the Pricing plans),
 * the public demo to try today, how setting up Avni works, and self-hosting. Steps and demo
 * logins come from the old site's /getting-started and /demo pages (/demo redirects here).
 */

import { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, BarChart3, Github, LayoutDashboard, ListChecks, MonitorSmartphone, Rocket, Smartphone, Users, Wrench,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import BookDemoLink from '@/components/ui/BookDemoLink';
import FaqList from '@/components/faq/FaqList';
import { faqCategories } from '@/data/faqs';

export const metadata: Metadata = {
  title: 'Getting Started - Avni',
  description: 'Three ways to start with Avni: build it yourself on the free plan, build it with our training, or have us build it for you. Try the demo app today.',
  openGraph: {
    title: 'Getting Started - Avni',
    description: 'Three ways to start with Avni, and a demo app you can try today.',
    url: '/getting-started',
  },
  alternates: { canonical: '/getting-started/' },
};

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.openchsclient';
const DOCS = 'https://avni.readme.io/docs';

const buttonPrimary = 'inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#419372] text-white rounded-full font-anek font-semibold text-base hover:bg-[#357a5e] transition-colors';
const buttonSecondary = 'inline-flex items-center justify-center gap-2 px-7 py-3 border-2 border-[#419372] text-[#2a7559] rounded-full font-anek font-semibold text-base hover:bg-[#419372] hover:text-white transition-colors';
const label = 'font-anek font-semibold tracking-wide text-xs md:text-sm uppercase text-[#B8481F] mb-3';
const h2 = 'font-anek font-bold text-3xl md:text-4xl leading-tight text-[#0b2540]';

// The three Pricing plans, as paths
const paths = [
  {
    plan: 'Self-Service · Free',
    title: 'Build it yourself',
    text: 'Create your app on the free plan, with help from the Avni community. Your first month of hosting is free.',
    bestFor: 'Simple projects: fewer than 5 forms with straightforward rules',
    action: { label: 'Get started', href: '/signup' },
  },
  {
    plan: 'Assisted Self-Service · ₹40,000 one-time',
    title: 'Build it with our training',
    text: '12 hours of live, hands-on training for your team, then 8 hours of expert help as you set up.',
    bestFor: 'Teams who want to own their app and start strong',
    action: { label: 'Get started', href: '/signup' },
  },
  {
    plan: 'Avni Managed · Custom quote',
    title: 'Have us build it for you',
    text: 'We set Avni up for your programme, move your existing data, and train your trainers to roll it out.',
    bestFor: 'Complex programmes, or teams without time to build',
    action: { label: 'Book a demo', href: 'demo' },
  },
];

const parts = [
  { icon: Smartphone, title: 'Field app', text: 'Android app for field workers. Works offline.' },
  { icon: Wrench, title: 'App designer', text: 'In the browser: forms, visits, rules and users.' },
  { icon: MonitorSmartphone, title: 'Data entry in the browser', text: 'For office staff who enter or review records.' },
  { icon: BarChart3, title: 'Reports and dashboards', text: 'For programme managers, built on Metabase.' },
];

// From the old /demo page. These are shared logins to sample programmes.
const demoLogins = [
  { programme: 'Pregnancy and child nutrition', user: 'preg-child@cpdemo' },
  { programme: 'Non-communicable disease control', user: 'ncd-user@cpdemo' },
  { programme: 'Community programme (Phulwari)', user: 'phulwari-user@cpdemo' },
  { programme: 'Teacher development', user: 'demo@teachdemo' },
  { programme: 'Social security facilitation', user: 'demo@ssdemo' },
  { programme: 'Silt excavation from water bodies', user: 'demo@wbd' },
  { programme: 'Waste management', user: 'demo@wmdemo' },
];
const DEMO_PASSWORD = 'password';

const steps = [
  { icon: ListChecks, title: 'Describe your programme', text: 'Who you serve, the visits they get, and the forms field workers fill, with skip logic, validations and visit schedules.' },
  { icon: Users, title: 'Set up places and users', text: 'Add the locations you work in, create users for each area, and add translations for your field workers’ languages.' },
  { icon: Smartphone, title: 'Test on the phone', text: 'Install the field app, log in as a test user, and try it out. Change what you need and sync again.' },
  { icon: Rocket, title: 'Go live', text: 'Create your field workers’ logins, train them, and start collecting.' },
  { icon: LayoutDashboard, title: 'See progress', text: 'Build reports and dashboards for your programme team, and export data when you need it.' },
];

export default function GettingStartedPage() {
  const faqs = faqCategories.find(c => c.id === 'getting-started')?.faqs ?? [];

  return (
    <>
      <Header />
      <main className="pt-[72px]">
        {/* Intro and the three ways to start */}
        <Section bg="white" spacing="none" className="py-12 md:py-16">
          <Container>
            <div className="max-w-6xl mx-auto">
              <div className="max-w-3xl mb-10 md:mb-12">
                <p className={label}>Getting started</p>
                <h1 className="font-anek font-bold text-4xl md:text-5xl leading-tight text-[#0b2540] mb-4">
                  Three ways to start with Avni
                </h1>
                <p className="font-noto text-lg leading-relaxed text-[#475467]">
                  Choose how much help you want. Every way gives you the same Avni, and you can move to more help at any time.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {paths.map(({ plan, title, text, bestFor, action }) => (
                  <div key={title} className="flex flex-col rounded-2xl border border-[#EAECF0] bg-[#FCFCFD] p-7">
                    <p className="font-noto text-xs font-semibold uppercase tracking-wide text-[#2a7559] mb-3">{plan}</p>
                    <h2 className="font-anek font-bold text-2xl text-[#0b2540] mb-2">{title}</h2>
                    <p className="font-noto text-base leading-relaxed text-[#344054] mb-4">{text}</p>
                    <p className="font-noto text-sm text-[#667085] mb-6"><span className="font-semibold">Best for:</span> {bestFor}</p>
                    <div className="mt-auto">
                      {action.href === 'demo'
                        ? <BookDemoLink className={buttonSecondary}>{action.label}</BookDemoLink>
                        : <Link href={action.href} className={buttonPrimary}>{action.label}</Link>}
                    </div>
                  </div>
                ))}
              </div>
              <p className="font-noto text-sm text-[#667085] mt-5">
                Hosting prices and what each plan includes are on the <Link href="/pricing" className="font-medium text-[#2a7559] underline underline-offset-2">Pricing page</Link>.
              </p>
            </div>
          </Container>
        </Section>

        {/* Try the demo today */}
        <Section bg="cream" spacing="none" className="py-12 md:py-16">
          <Container>
            <div id="demo" className="max-w-6xl mx-auto scroll-mt-28 grid grid-cols-1 lg:grid-cols-5 gap-10">
              <div className="lg:col-span-2">
                <p className={label}>Try it today</p>
                <h2 className={`${h2} mb-4`}>See Avni with a sample programme</h2>
                <p className="font-noto text-base leading-relaxed text-[#475467] mb-6">
                  These sample programmes are based on real Avni programmes. Log in to see what field workers see.
                </p>
                <ol className="space-y-4 font-noto text-base text-[#344054]">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#419372] text-white font-anek font-semibold text-sm flex items-center justify-center">1</span>
                    <span>Install <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="font-medium text-[#2a7559] underline underline-offset-2">Avni from the Play Store</a> on an Android phone.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#419372] text-white font-anek font-semibold text-sm flex items-center justify-center">2</span>
                    <span>Log in with one of the demo users. The password for all of them is <code className="px-1.5 py-0.5 rounded bg-white font-mono text-sm">{DEMO_PASSWORD}</code>.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#419372] text-white font-anek font-semibold text-sm flex items-center justify-center">3</span>
                    <span>The same logins work in the browser at <a href="https://app.avniproject.org" target="_blank" rel="noopener noreferrer" className="font-medium text-[#2a7559] underline underline-offset-2">app.avniproject.org</a>, where you can see how the app is designed.</span>
                  </li>
                </ol>
              </div>
              <div className="lg:col-span-3">
                <div className="rounded-2xl bg-white border border-[#F3E3D3] overflow-hidden">
                  <table className="w-full text-left">
                    <thead className="bg-[#FFF5EC]">
                      <tr>
                        <th className="px-5 py-3 font-anek font-semibold text-sm text-[#0b2540]">Sample programme</th>
                        <th className="px-5 py-3 font-anek font-semibold text-sm text-[#0b2540]">Demo user</th>
                      </tr>
                    </thead>
                    <tbody>
                      {demoLogins.map(({ programme, user }) => (
                        <tr key={user} className="border-t border-[#F3E3D3]">
                          <td className="px-5 py-3 font-noto text-sm text-[#344054]">{programme}</td>
                          <td className="px-4 sm:px-5 py-3 font-mono text-xs sm:text-sm text-[#0b2540] whitespace-nowrap">{user}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-noto text-sm text-[#667085] mt-4">
                  Prefer a guided tour? <BookDemoLink className="font-medium text-[#2a7559] underline underline-offset-2">Book a demo</BookDemoLink> and we&apos;ll show Avni with a programme like yours.
                </p>
              </div>
            </div>
          </Container>
        </Section>

        {/* The parts of Avni */}
        <Section bg="white" spacing="none" className="py-12 md:py-16">
          <Container>
            <div className="max-w-6xl mx-auto">
              <p className={label}>What you get</p>
              <h2 className={`${h2} mb-8`}>Four parts, one system</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {parts.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-2xl border border-[#EAECF0] p-6">
                    <div className="w-11 h-11 rounded-xl bg-[#E8F3EE] text-[#2a7559] flex items-center justify-center mb-4"><Icon size={22} /></div>
                    <h3 className="font-anek font-bold text-lg text-[#0b2540] mb-1">{title}</h3>
                    <p className="font-noto text-sm leading-relaxed text-[#475467]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* How setting up works */}
        <Section bg="sky" spacing="none" className="py-12 md:py-16">
          <Container>
            <div className="max-w-6xl mx-auto">
              <p className={label}>How it works</p>
              <h2 className={`${h2} mb-3`}>From idea to field in five steps</h2>
              <p className="font-noto text-base text-[#475467] mb-8 max-w-3xl">
                You do these yourself on Self-Service, with our trainers on Assisted Self-Service, or we do them for you on Avni Managed.
              </p>
              <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {steps.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="rounded-2xl bg-white p-6 border border-[#DCEAF3]">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-anek font-bold text-3xl text-[#1D6A8F]">{i + 1}</span>
                      <Icon size={20} className="text-[#1D6A8F]" />
                    </div>
                    <h3 className="font-anek font-bold text-lg leading-snug text-[#0b2540] mb-1">{title}</h3>
                    <p className="font-noto text-sm leading-relaxed text-[#475467]">{text}</p>
                  </li>
                ))}
              </ol>
              <p className="font-noto text-sm text-[#475467] mt-6">
                Step-by-step guides are in the <a href={`${DOCS}/implementers-guide`} target="_blank" rel="noopener noreferrer" className="font-medium text-[#2a7559] underline underline-offset-2">implementer&apos;s guide</a>.
              </p>
            </div>
          </Container>
        </Section>

        {/* Host it yourself */}
        <Section bg="white" spacing="none" className="py-12 md:py-14">
          <Container>
            <div className="max-w-6xl mx-auto rounded-2xl border border-[#EAECF0] p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#F2F4F7] text-[#0b2540] flex items-center justify-center flex-shrink-0"><Github size={24} /></div>
              <div className="flex-1">
                <h2 className="font-anek font-bold text-2xl text-[#0b2540] mb-1">Prefer to host Avni yourself?</h2>
                <p className="font-noto text-base text-[#475467]">
                  Avni is open source (AGPL 3.0). You can run it on your own servers with the setup guides, and ask the community on Discord if you get stuck.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <a href={`${DOCS}/environment-setup-guides`} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>Setup guides <ArrowRight size={16} /></a>
                <a href="https://github.com/avniproject" target="_blank" rel="noopener noreferrer" className={buttonSecondary}>Source code <ArrowRight size={16} /></a>
              </div>
            </div>
          </Container>
        </Section>

        {/* Questions */}
        <Section bg="gray" spacing="none" className="py-12 md:py-16">
          <Container>
            <div className="max-w-3xl mx-auto">
              <h2 className={`${h2} mb-6 text-center`}>Questions</h2>
              <FaqList faqs={faqs} />
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
                <Link href="/signup" className={buttonPrimary}>Get started</Link>
                <BookDemoLink className={buttonSecondary}>Book a demo</BookDemoLink>
              </div>
              <p className="text-center font-noto text-sm text-[#667085] mt-4">
                More answers on the <Link href="/resources/faq" className="font-medium text-[#2a7559] underline underline-offset-2">FAQ page</Link>.
              </p>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
