/**
 * Why NGOs choose Avni
 * The original Figma layout (four reasons, icon above each), with the current wording
 */

import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const benefits = [
  {
    id: "priced-for-non-profits",
    title: "Priced For Non-Profits",
    description: "Open source, with no licence fee. Pay only for help and hosting, if you need them.",
    icon: "/icons/affordable.webp",
  },
  {
    id: "partners-who-stay",
    title: "Partners Who Stay",
    description: "26 of 27 partners renewed in 2025. We stay with you as your programme grows.",
    icon: "/icons/sustainable.webp",
  },
  {
    id: "no-coding-needed",
    title: "No Coding Needed",
    description: "Your team builds forms, visits and rules in a browser. We train you to do it yourself.",
    icon: "/icons/setup-in-minutes.webp",
  },
  {
    id: "team-that-knows-the-field",
    title: "A Team That Knows The Field",
    description: "An India-based team in your time zone, who visit programmes on the ground.",
    icon: "/icons/local-support.webp",
  },
];

export default function WhyChooseAvni() {
  return (
    <Section spacing="lg" className="bg-[#F5F5F5]">
      <Container>
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 lg:mb-[60px]">
          <p className="font-anek font-medium text-xs md:text-sm leading-tight text-[#fba47e] uppercase mb-3 md:mb-4">
            WHY NGOS CHOOSE AVNI
          </p>
          <h2 className="font-anek font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0b2540] mb-4 md:mb-6">
            Built For Non-Profits, By People Who Work With Them
          </h2>
          <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] max-w-3xl mx-auto px-4">
            Still managing field data on paper? Avni helps you go digital, with the support you need at every step.
          </p>
        </div>

        {/* Benefits Grid - 1→2→4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.id}
              className="bg-white rounded-2xl p-6 md:p-8 text-center hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4 md:mb-6">
                <div className="relative w-16 h-16 md:w-20 md:h-20">
                  <Image
                    src={benefit.icon}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Title */}
              <h3 className="font-anek font-bold text-lg md:text-xl leading-tight text-[#0b2540] mb-3 md:mb-4">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
