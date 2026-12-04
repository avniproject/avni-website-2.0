/**
 * Solutions That Power Your Programs
 * The original Figma layout (two columns of grey cards), with the current wording; each links to its use case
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
    <Section spacing="lg">
      <Container>
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-anek font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0b2540] mb-4 md:mb-6">
            Solutions That Power Your Programs
          </h2>
          <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] max-w-3xl mx-auto">
            One app for the different kinds of work your programme does.
          </p>
        </div>

        {/* Solutions Grid - 1→2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {solutions.map((solution) => (
            <div
              key={solution.id}
              className="bg-[#F5F5F5] rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="relative w-12 h-12 md:w-16 md:h-16">
                    <Image
                      src={solution.icon}
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  {/* Title */}
                  <h3 className="font-anek font-bold text-lg md:text-xl leading-tight text-[#0b2540] mb-3">
                    {solution.title}
                  </h3>

                  {/* Description */}
                  <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] mb-4">
                    {solution.description}
                  </p>

                  {/* CTA Link */}
                  <Link
                    href={solution.ctaLink}
                    className="font-noto font-bold text-sm leading-tight text-[#419372] hover:underline inline-flex items-center gap-1"
                  >
                    {solution.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
