"use client";

import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import { partners } from "@/data";

// recognitions: also show the DPG Registry recognition and the Economic Survey feature under the logos
export default function TrustedBy({ recognitions = false }: { recognitions?: boolean }) {
  return (
    <Section spacing="none" className="pt-12 md:pt-16 pb-6 md:pb-8">
      <div className="w-full">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-anek font-semibold tracking-wide text-base md:text-lg lg:text-xl leading-tight text-[#B8481F] uppercase">
            Trusted by 70+ NGOs
          </h2>
        </div>

        {/* Marquee Container */}
        <div className="relative overflow-hidden w-full">
          <div className="flex animate-marquee">
            {/* First set of logos */}
            {partners.map((partner, index) => (
              <Link
                key={`first-${index}`}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`Visit ${partner.name} website`}
                aria-label={`Visit ${partner.name} website`}
                className="flex-shrink-0 mx-8 md:mx-12 lg:mx-16 hover:scale-110 transition-transform"
              >
                <div className="relative w-[140px] md:w-[160px] lg:w-[180px] h-[60px] md:h-[70px] lg:h-[80px]">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    title={partner.name}
                    width={180}
                    height={80}
                    className="object-contain transition-all w-full h-full"
                    loading="lazy"
                    sizes="(max-width: 768px) 140px, (max-width: 1024px) 160px, 180px"
                    quality={70}
                  />
                </div>
              </Link>
            ))}
            {/* Duplicate set for seamless loop */}
            {partners.map((partner, index) => (
              <Link
                key={`second-${index}`}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`Visit ${partner.name} website`}
                aria-label={`Visit ${partner.name} website`}
                className="flex-shrink-0 mx-8 md:mx-12 lg:mx-16 hover:scale-110 transition-transform"
              >
                <div className="relative w-[140px] md:w-[160px] lg:w-[180px] h-[60px] md:h-[70px] lg:h-[80px]">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    title={partner.name}
                    width={180}
                    height={80}
                    className="object-contain transition-all w-full h-full"
                    loading="lazy"
                    sizes="(max-width: 768px) 140px, (max-width: 1024px) 160px, 180px"
                    quality={70}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {recognitions && (
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 px-4 text-center">
            <span className="font-noto text-sm text-[#475467]">Recognised by</span>
            <a href="https://www.digitalpublicgoods.net/r/avni" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#EAECF0] bg-white px-4 py-2 hover:border-[#419372]">
              <Image src="/footer/DPG.png" alt="" width={28} height={28} className="h-6 w-auto" />
              <span className="font-noto text-sm font-semibold text-[#0b2540]">Digital Public Goods Registry</span>
            </a>
            {/* "Featured in", not "recognised by": Avni appears through ATECF's waterbodies project (Arjun to confirm) */}
            <span className="font-noto text-sm text-[#475467] sm:ml-2">Featured in</span>
            <a href="https://www.indiabudget.gov.in/economicsurvey/doc/eschapter/echap09.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#EAECF0] bg-white px-4 py-2 hover:border-[#419372]">
              <Image src="/footer/economic_survey.png" alt="" width={28} height={28} className="h-6 w-auto" />
              <span className="font-noto text-sm font-semibold text-[#0b2540]">Economic Survey of India 2024–25</span>
            </a>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
          will-change: transform;
        }

        @media (min-width: 768px) {
          .animate-marquee {
            animation: marquee 30s linear infinite;
          }
        }

        @media (min-width: 1024px) {
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        }
      `}</style>
    </Section>
  );
}
