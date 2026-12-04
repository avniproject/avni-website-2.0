/**
 * Why NGOs choose Avni
 * The original Figma icons and wording style, beside a real photo from the field; each reason
 * links to the proof behind it.
 */

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const benefits = [
  {
    id: "priced-for-non-profits",
    title: "Priced For Non-Profits",
    description: "Open source, with no licence fee. Pay only for help and hosting, if you need them.",
    icon: "/icons/affordable.webp",
    proof: "See plans, from free",
    href: "/pricing/",
  },
  {
    id: "partners-who-stay",
    title: "Partners Who Stay",
    description: "26 of 27 partners renewed in 2025. We stay with you as your programme grows.",
    icon: "/icons/sustainable.webp",
    proof: "Read the 2025 review",
    href: "/blog/2025-12-22-avni-in-2025/",
  },
  {
    id: "no-coding-needed",
    title: "No Coding Needed",
    description: "Your team builds forms, visits and rules in a browser. We train you to do it yourself.",
    icon: "/icons/setup-in-minutes.webp",
    proof: "How Launchpad trains NGO teams",
    href: "/blog/2026-04-01-avni-launchpad-experience/",
  },
  {
    id: "team-that-knows-the-field",
    title: "A Team That Knows The Field",
    description: "An India-based team in your time zone, who visit programmes on the ground.",
    icon: "/icons/local-support.webp",
    proof: "Read about a field visit",
    href: "/blog/2023-10-04-my-reflections-from-first-Avni-field-visit-after-joining-as-ba/",
  },
];

export default function WhyChooseAvni() {
  return (
    <Section spacing="none" className="py-14 md:py-16">
      <Container>
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="font-anek font-semibold tracking-wide text-xs md:text-sm leading-tight text-[#B8481F] uppercase mb-3">
            WHY NGOS CHOOSE AVNI
          </p>
          <h2 className="font-anek font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0b2540] mb-3">
            Built For Non-Profits, By People Who Work With Them
          </h2>
          <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] max-w-3xl mx-auto px-4">
            Still managing field data on paper? Avni helps you go digital, with the support you need at every step.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-center">
          {/* The people Avni is built for */}
          <figure className="relative aspect-[4/3] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/img/2023-10-04-my-reflections-from-first-Avni-field-visit-after-joining-as-ba/arogya_saheli_using_avni.webp"
              alt="Arogya Sahelis, community health workers, recording a visit in Avni with the Avni team"
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
            />
            <figcaption className="absolute left-4 bottom-4 right-4 sm:right-auto rounded-full bg-white/95 px-4 py-2 font-noto text-xs md:text-sm text-[#0b2540] shadow">
              Arogya Sahelis with the Avni team · Dharampur, Gujarat
            </figcaption>
          </figure>

          {/* Four reasons, each with its proof */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 md:gap-y-10">
            {benefits.map((benefit) => (
              <div key={benefit.id}>
                <div className="relative w-12 h-12 md:w-14 md:h-14 mb-4">
                  <Image src={benefit.icon} alt="" fill className="object-contain" />
                </div>
                <h3 className="font-anek font-bold text-lg md:text-xl leading-tight text-[#0b2540] mb-2">
                  {benefit.title}
                </h3>
                <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] mb-3">
                  {benefit.description}
                </p>
                <Link href={benefit.href} className="font-noto font-bold text-sm leading-tight text-[#419372] hover:underline">
                  {benefit.proof} &gt;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
