/**
 * Solutions That Power Your Programs
 * The original Figma cards and icons, three across, with the current wording; each card links to its use case
 */

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const solutions = [
  {
    id: "case-management",
    title: "Case Management",
    description: "Follow each person or household over months, with visits scheduled for you.",
    icon: "/icons/case-management.webp",
    cta: "Learn More >",
    ctaLink: "/use-cases/#case-management",
  },
  {
    id: "reporting",
    title: "Reporting",
    description: "Dashboards for field workers, managers and funders, from the same data.",
    icon: "/icons/reporting.webp",
    cta: "Learn More >",
    ctaLink: "/use-cases/#reporting",
  },
  {
    id: "cohort-studies",
    title: "Cohort Based Research Studies",
    description: "Visit the same people round after round, with every record linked.",
    icon: "/icons/cohort-based.webp",
    cta: "Learn More >",
    ctaLink: "/use-cases/#cohort-studies",
  },
  {
    id: "surveys",
    title: "Surveys",
    description: "Run surveys across thousands of homes, offline, with skip logic and checks.",
    icon: "/icons/surveys.webp",
    cta: "Learn More >",
    ctaLink: "/use-cases/#surveys",
  },
  {
    id: "mobile-medical",
    title: "Mobile Medical Units & Camps",
    description: "Every desk at a camp shares patient records, even with no internet.",
    icon: "/icons/mobile-units.webp",
    cta: "Learn More >",
    ctaLink: "/use-cases/#mobile-medical",
  },
];

export default function Solutions() {
  return (
    <Section spacing="none" bg="gray" className="py-14 md:py-16">
      <Container>
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-anek font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0b2540] mb-3">
            Solutions That Power Your Programs
          </h2>
          <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] max-w-3xl mx-auto">
            One app for the different kinds of work your programme does.
          </p>
        </div>

        {/* Three across on laptops, the last two centred; each whole card opens its use case */}
        <div className="flex flex-wrap justify-center gap-5 md:gap-6 max-w-6xl mx-auto">
          {solutions.map((solution) => (
            <Link
              key={solution.id}
              href={solution.ctaLink}
              className="group flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl p-6 md:p-7 border border-transparent hover:border-[#F3C7B0] hover:shadow-lg transition-all duration-300"
            >
              <div className="relative w-12 h-12 md:w-14 md:h-14 mb-5">
                <Image src={solution.icon} alt="" fill className="object-contain" />
              </div>
              <h3 className="font-anek font-bold text-lg md:text-xl leading-tight text-[#0b2540] mb-2">
                {solution.title}
              </h3>
              <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] mb-5">
                {solution.description}
              </p>
              <span className="mt-auto font-noto font-bold text-sm leading-tight text-[#419372] group-hover:underline">
                {solution.cta}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
