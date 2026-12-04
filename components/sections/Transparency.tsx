/**
 * Transparency You Can Trust
 * The original Figma layout (four points with icons), with the current wording
 */

import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const features = [
  {
    id: "recorded-at-the-doorstep",
    title: "Recorded At The Doorstep",
    description: "Entered during the visit, not copied from registers later.",
    icon: "/icons/smarter-implementation.webp",
  },
  {
    id: "checked-as-entered",
    title: "Checked As It Is Entered",
    description: "Rules catch mistakes before they reach a report.",
    icon: "/icons/data-trust.webp",
  },
  {
    id: "progress-live",
    title: "Progress, Live",
    description: "Dashboards update as phones sync.",
    icon: "/icons/see-impact.webp",
  },
  {
    id: "yours-to-export",
    title: "Yours To Export",
    description: "Download the full data any time.",
    icon: "/icons/seamless-data.webp",
  },
];

export default function Transparency() {
  return (
    <Section spacing="lg" className="bg-white">
      <Container>
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 lg:mb-[60px]">
          <p className="font-anek font-medium text-xs md:text-sm leading-tight text-[#fba47e] uppercase mb-3 md:mb-4">
            FOR DONORS
          </p>
          <h2 className="font-anek font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0b2540] mb-4 md:mb-6">
            Transparency You Can Trust
          </h2>
          <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] max-w-3xl mx-auto px-4">
            Funders see what is happening on the ground <span className="bg-[#FFF4E6] px-1">as it happens</span>, from data they can rely on.
          </p>
        </div>

        {/* Features Grid - 1→2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-x-20 lg:gap-y-[60px]">
          {features.map((feature) => (
            <div key={feature.id} className="flex gap-4 md:gap-6 items-start">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="relative w-10 h-10 md:w-12 md:h-12">
                  <Image
                    src={feature.icon}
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
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
