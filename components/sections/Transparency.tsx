/**
 * Transparency You Can Trust
 * The original Figma icons and points, beside a real public dashboard built on Avni data
 * (Shelter Associates).
 */

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const features = [
  { id: "recorded-at-the-doorstep", title: "Recorded At The Doorstep", description: "Entered during the visit, not copied from registers later.", icon: "/icons/smarter-implementation.webp" },
  { id: "checked-as-entered", title: "Checked As It Is Entered", description: "Rules catch mistakes before they reach a report.", icon: "/icons/data-trust.webp" },
  { id: "progress-live", title: "Progress, Live", description: "Dashboards update as phones sync.", icon: "/icons/see-impact.webp" },
  { id: "yours-to-export", title: "Yours To Export", description: "Download the full data any time.", icon: "/icons/seamless-data.webp" },
];

export default function Transparency() {
  return (
    <Section spacing="none" className="py-14 md:py-16">
      <Container>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <p className="font-anek font-semibold tracking-wide text-xs md:text-sm leading-tight text-[#B8481F] uppercase mb-3">
              FOR DONORS
            </p>
            <h2 className="font-anek font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0b2540] mb-3">
              Transparency You Can Trust
            </h2>
            <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000] mb-8">
              Funders see what is happening on the ground <span className="bg-[#FFF4E6] px-1">as it happens</span>, from data they can rely on.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {features.map((feature) => (
                <div key={feature.id} className="flex gap-4 items-start">
                  <div className="relative flex-shrink-0 w-10 h-10 md:w-12 md:h-12">
                    <Image src={feature.icon} alt="" fill className="object-contain" />
                  </div>
                  <div>
                    <h3 className="font-anek font-bold text-lg leading-tight text-[#0b2540] mb-1.5">{feature.title}</h3>
                    <p className="font-noto text-sm md:text-base leading-relaxed text-[#000000]">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* A real public dashboard: Shelter Associates, from their Avni data */}
          <figure className="rounded-3xl bg-[#FFF4E6] p-5 md:p-8">
            <div className="rounded-xl bg-white shadow-xl overflow-hidden border border-[#F3E3CF]">
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#F9F5F0] border-b border-[#F3E3CF]">
                <span className="w-2 h-2 rounded-full bg-[#F4A07A]" /><span className="w-2 h-2 rounded-full bg-[#FFD166]" /><span className="w-2 h-2 rounded-full bg-[#419372]" />
                <span className="ml-2 font-noto text-[11px] text-[#98A2B3]">shelter-associates.org · live dashboard</span>
              </div>
              <Image src="/img/home/shelter-dashboard.webp" alt="Shelter Associates' public dashboard: slums surveyed, households and quality-of-living scores for Kolhapur, Navi Mumbai and Panvel" width={1010} height={749} className="w-full h-auto" />
            </div>
            <figcaption className="text-center font-noto text-xs md:text-sm text-[#475467] mt-4">
              Shelter Associates publishes live slum data from Avni on its website.{' '}
              <Link href="/blog/shelter-journey-remoulding-data-collection-paper-kobotoolbox-avni/" className="font-bold text-[#419372] hover:underline">Read their story &gt;</Link>
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}
