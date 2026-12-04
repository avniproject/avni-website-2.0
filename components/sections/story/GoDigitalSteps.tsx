/**
 * Go digital in four steps: from the first call to the field, on a light band
 */

import Link from 'next/link';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import BookDemoLink from '@/components/ui/BookDemoLink';
import { EYEBROW, H2 } from './styles';

const steps = [
  { title: 'Let’s Talk', text: 'We learn about your programme, your goals and the help you need.' },
  { title: 'Choose Your Plan', text: 'Set it up yourself, have our team do it, or a mix. Start free.' },
  { title: 'Set Up And Train', text: 'Forms, visits and reports built for your programme, with hands-on training for your team.' },
  { title: 'Launch', text: 'Your team goes to the field with Avni, and we stay with you as you grow.' },
];

export default function GoDigitalSteps() {
  return (
    <Section spacing="none" bg="cream" className="py-14 md:py-16">
      <Container>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <p className={EYEBROW}>GETTING STARTED</p>
            <h2 className={H2}>
              Go <span className="relative inline-block z-0">Digital<span className="absolute bottom-[4px] md:bottom-[6px] left-0 right-0 h-[10px] md:h-[14px] bg-[#FFD84D] -z-10" /></span> In Four Steps
            </h2>
          </div>
          <ol className="relative grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 text-center">
            {/* a dashed line joining the steps on laptops */}
            <span className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-[#F4C9A8]" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative mx-auto mb-5 flex items-center justify-center w-14 h-14 rounded-full bg-[#FFD166] font-anek font-bold text-2xl text-[#0b2540] ring-8 ring-[#FFF8F0]">{i + 1}</span>
                <h3 className="font-anek font-bold text-lg md:text-xl text-[#0b2540] mb-2">{s.title}</h3>
                <p className="font-noto text-sm md:text-base leading-relaxed text-[#475467] max-w-[240px] mx-auto">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-10 md:mt-12">
            <Link href="/signup" className="flex items-center justify-center px-8 h-12 bg-[#419372] text-white rounded-[20px] font-anek font-medium text-base hover:bg-[#419372]/90 transition-all">Get started</Link>
            <BookDemoLink className="flex items-center justify-center px-8 h-12 border-2 border-[#419372] text-[#419372] rounded-[20px] font-anek font-medium text-base hover:bg-[#419372] hover:text-white transition-all">Book a demo</BookDemoLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
