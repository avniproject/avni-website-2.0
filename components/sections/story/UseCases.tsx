'use client';

/**
 * Use cases: one line on how widely Avni is used, then the five kinds of work as a numbered list
 * that opens one at a time, beside a screenshot of the Avni app for the open one (taken from the
 * Features page recordings of Avni 18.3 with demo data, public/img/features/app-2026; camps from the camp mode release post)
 */

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { BADGE, num } from './styles';

const useCases = [
  { id: 'case-management', title: 'Case Management', text: 'Follow each person or household over months, with visits scheduled for you.', screen: '/img/home/screens/usecase-case-management.webp', alt: 'A child’s page in the Avni app: his programme, a summary of his health and an overdue follow-up visit' },
  { id: 'cohort-studies', title: 'Cohort Based Research Studies', text: 'Visit the same people round after round, with every record linked, even offline.', screen: '/img/home/screens/usecase-cohort.webp', alt: 'An adolescent’s page in the Avni app: the baseline visit done, the endline visit due' },
  { id: 'surveys', title: 'Surveys', text: 'Run surveys across thousands of homes, offline, with skip logic and checks.', screen: '/img/home/screens/usecase-survey.webp', alt: 'A registration form being filled in the Avni app' },
  { id: 'reporting', title: 'Reporting', text: 'Dashboards for field workers, managers and funders, from the same data.', screen: '/img/home/screens/usecase-reporting.webp', alt: 'A dashboard in the Avni app: children by nutritional status and follow-up visits due or overdue' },
  { id: 'mobile-medical', title: 'Mobile Medical Units And Camps', text: 'Every desk at a camp shares patient records, even with no internet.', screen: '/img/camp-mode/running-hub.webp', alt: 'Camp mode in the Avni app: phones at a camp sharing records with a hub phone' },
];

export default function UseCases() {
  const [open, setOpen] = useState(0);
  return (
    <Section spacing="none" className="py-14 md:py-16">
      <Container>
        <div className="max-w-6xl mx-auto">
          <p className="font-anek font-bold text-2xl md:text-3xl lg:text-4xl leading-snug text-center text-[#2a7559] max-w-3xl mx-auto mb-10 md:mb-12">
            “Avni supports community programmes of every kind, to deliver better services where they’re needed most.”
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <ol className="border-t border-[#EAECF0]">
              {useCases.map((u, i) => (
                <li key={u.id} className="border-b border-[#EAECF0]">
                  <button onClick={() => setOpen(i)} aria-expanded={open === i} className="w-full flex items-start gap-4 py-5 text-left">
                    <span className={BADGE}>{num(i + 1)}</span>
                    <span>
                      <span className={`block font-anek font-bold text-lg md:text-xl leading-tight ${open === i ? 'text-[#0b2540]' : 'text-[#475467]'}`}>{u.title}</span>
                      {open === i && (
                        <span className="block mt-2 font-noto text-sm md:text-base leading-relaxed text-[#475467]">
                          {u.text}{' '}
                          <Link href={`/use-cases/#${u.id}`} className="font-bold text-[#419372] hover:underline">Learn More &gt;</Link>
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="flex justify-center rounded-2xl bg-[#EEF5FA] py-8">
              <div className="w-[min(300px,82vw)] sm:w-[260px] rounded-[30px] bg-[#0b2540] p-2 shadow-xl">
                <div className="relative aspect-[540/1082] rounded-[24px] overflow-hidden bg-white">
                  <Image key={useCases[open].screen} src={useCases[open].screen} alt={useCases[open].alt} fill sizes="(max-width: 640px) 290px, 244px" className="object-cover object-top animate-[fadeIn_0.4s_ease-out]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
