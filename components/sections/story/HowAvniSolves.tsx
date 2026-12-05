/**
 * How Avni solves these problems: four answers on cards overlapping a wide real field photo
 */

import Image from 'next/image';
import Link from 'next/link';
import { Blocks, WifiOff, LineChart, ShieldCheck } from 'lucide-react';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { BADGE, EYEBROW, H2, num } from './styles';

const answers: { title: string; text: string; icon: typeof Blocks; link?: { href: string; label: string } }[] = [
  { title: 'No Coding Needed', text: 'Your team builds forms, visit schedules and rules in a browser. We train you to do it yourself, and help as the programme grows.', icon: Blocks },
  { title: 'Works Offline', text: 'Every feature of the field app works without internet, in the worker’s own language. Phones sync when they get a signal.', icon: WifiOff },
  { title: 'Programme Monitoring', text: 'Avni flags missed follow-ups, irregular participation and people who need more support, so teams act in time. Dashboards in the app, and reports in Metabase, Superset or Jasper, give managers and funders the data for monitoring and evaluation.', icon: LineChart },
  { title: 'Safe And Private', text: 'Your data stays in India. You decide who sees and changes what, and every record shows who created and last changed it.', icon: ShieldCheck,
    link: { href: '/data-protection', label: 'Getting ready for the DPDP Act' } },
];

export default function HowAvniSolves() {
  return (
    <Section spacing="none" className="pb-14 md:pb-16">
      <Container>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <p className={EYEBROW}>THE ANSWER</p>
            <h2 className={H2}>How Avni Solves These Problems</h2>
            <p className="font-noto text-sm md:text-base lg:text-lg leading-relaxed text-[#475467] mt-3 max-w-2xl mx-auto">
              Collect data, manage cases and monitor programmes in one platform. Your teams see whom they reach, where gaps appear and when to act, and give better service to the people they serve.
            </p>
          </div>
          <div className="relative h-[220px] md:h-[340px] rounded-t-2xl overflow-hidden">
            <Image
              src="/img/2024-11-27-Project-Potential-Bihar-Health-Access-Digitisation-Case-study/community.webp"
              alt="Villagers in Kishanganj, Bihar, holding the health cards they registered for through Avni"
              fill
              sizes="1152px"
              className="object-cover object-[center_35%]"
            />
          </div>
          <div className="relative -mt-14 md:-mt-20 mx-3 md:mx-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {answers.map(({ title, text, icon: Icon, link }, i) => (
              <div key={title} className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(11,37,64,0.10)]">
                <div className="flex justify-between items-start gap-3 mb-5">
                  <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#FFF1EA] text-[#E07A4F]"><Icon size={24} /></span>
                  <span className={BADGE}>{num(i + 1)}</span>
                </div>
                <h3 className="font-anek font-bold text-lg md:text-xl leading-tight text-[#0b2540] mb-2">{title}</h3>
                <p className="font-noto text-sm md:text-base leading-relaxed text-[#475467]">{text}</p>
                {link && (
                  <Link href={link.href} className="inline-block mt-3 font-noto font-bold text-sm text-[#419372] hover:underline">{link.label} &gt;</Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
