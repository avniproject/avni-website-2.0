/**
 * Solutions That Power Your Programs
 * The original Figma icons on cards that show a real programme doing that kind of work, with the
 * NGOs that use it; each card links to its use case.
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
    photo: "/img/2024-09-17-My-First-Field-Visit-to-Harsha-Trust-Seeing-Avni’s-Impact-in-Action/APF_Blog_5.webp",
    alt: "Community health workers at Harsha Trust recording visits on their phones",
    usedBy: "Calcutta Kids, Hasiru Dala, Purna Clinic",
  },
  {
    id: "reporting",
    title: "Reporting",
    description: "Dashboards for field workers, managers and funders, from the same data.",
    icon: "/icons/reporting.webp",
    photo: "/img/2024-11-11-jal-jeevan-mission-arghyam/1.webp",
    alt: "A village meeting during Jal Jeevan Mission work with Arghyam",
    usedBy: "Shelter Associates, Arghyam",
  },
  {
    id: "cohort-studies",
    title: "Cohort Based Research Studies",
    description: "Visit the same people round after round, with every record linked.",
    icon: "/icons/cohort-based.webp",
    photo: "/img/yenepoya-visit-20-06-2024/Continuum-of-care.webp",
    alt: "A session with the Yenepoya health and demographic surveillance team",
    usedBy: "Yenepoya HDSS",
  },
  {
    id: "surveys",
    title: "Surveys",
    description: "Run surveys across thousands of homes, offline, with skip logic and checks.",
    icon: "/icons/surveys.webp",
    photo: "/img/shelter-remoulding-data-collection/SA_surveyors_using_android_technology_for_data_collection.webp",
    alt: "Shelter Associates surveyors collecting household data on their phones",
    usedBy: "Shelter Associates, Maha PECOnet",
  },
  {
    id: "mobile-medical",
    title: "Mobile Medical Units & Camps",
    description: "Every desk at a camp shares patient records, even with no internet.",
    icon: "/icons/mobile-units.webp",
    photo: "/img/2024-11-27-Project-Potential-Bihar-Health-Access-Digitisation-Case-study/work.webp",
    alt: "A Project Potential health card camp in Kishanganj, Bihar, with records entered in Avni",
    usedBy: "Project Potential, Project Chashma",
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

        {/* Three across on laptops, the last two centred; each card opens its use case */}
        <div className="flex flex-wrap justify-center gap-5 md:gap-6 max-w-6xl mx-auto">
          {solutions.map((s) => (
            <Link
              key={s.id}
              href={`/use-cases/#${s.id}`}
              className="group flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={s.photo} alt={s.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="relative flex flex-col flex-1 px-6 pb-6 pt-9">
                {/* the designer's icon, on a white tile overlapping the photo */}
                <span className="absolute -top-7 left-6 flex items-center justify-center w-14 h-14 rounded-xl bg-white shadow-md">
                  <span className="relative w-9 h-9"><Image src={s.icon} alt="" fill className="object-contain" /></span>
                </span>
                <h3 className="font-anek font-bold text-lg md:text-xl leading-tight text-[#0b2540] mb-2">
                  {s.title}
                </h3>
                <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] mb-3">
                  {s.description}
                </p>
                <p className="font-noto text-xs md:text-sm text-[#667085] mb-4">
                  Used by <span className="font-semibold text-[#344054]">{s.usedBy}</span>
                </p>
                <span className="mt-auto font-noto font-bold text-sm leading-tight text-[#419372] group-hover:underline">
                  Learn More &gt;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
