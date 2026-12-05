/**
 * The obstacles most NGOs face: the problem Avni solves, beside a real home visit photo
 */

import Image from 'next/image';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { BADGE, EYEBROW, H2, num } from './styles';

const obstacles = [
  { title: 'Paper Registers', text: 'Paper-based data collection is slow, error-prone and hard to scale. Data arrives late or gets lost, and chances to act in time are missed.' },
  { title: 'Generic Tools That Don’t Fit', text: 'Generic data collection tools are hard to fit to a real programme: following the same people over time, planning visits and reporting to funders take costly custom work.' },
  { title: 'Reports That Count Activities, Not Change', text: 'Most reports count visits and meetings held. They rarely show who is being reached, what is changing, and where more support is needed.' },
];

export default function Obstacles() {
  return (
    <Section spacing="none" className="py-14 md:py-16">
      <Container>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <p className={EYEBROW}>THE PROBLEM</p>
            <h2 className={H2}>The Obstacles Most NGOs Face, That We Solve</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <figure className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/img/2024-09-17-My-First-Field-Visit-to-Harsha-Trust-Seeing-Avni’s-Impact-in-Action/APF_Blog_3-face-blurred.webp"
                alt="A child at a home visit by a Harsha Trust health worker"
                fill
                sizes="(max-width: 1024px) 100vw, 550px"
                className="object-cover"
              />
            </figure>
            <ol className="border-t border-[#EAECF0]">
              {obstacles.map((o, i) => (
                <li key={o.title} className="flex gap-4 py-6 border-b border-[#EAECF0]">
                  <span className={BADGE}>{num(i + 1)}</span>
                  <div>
                    <h3 className="font-anek font-bold text-lg md:text-xl leading-tight text-[#0b2540] mb-2">{o.title}</h3>
                    <p className="font-noto text-sm md:text-base leading-relaxed text-[#475467]">{o.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
