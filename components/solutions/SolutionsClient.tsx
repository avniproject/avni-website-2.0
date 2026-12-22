'use client';

/**
 * Solutions
 * Sector tabs (sidebar on desktop, scrolling row on phones) with each sector's text
 * (data/sectors.ts) and its case studies. Each sector is its own page (/solutions/education/),
 * so search engines can find it; the tabs are links between those pages. Older links with
 * ?sector=education (or ?solution=Education) are sent on to the sector's page.
 */

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BookDemoLink from '@/components/ui/BookDemoLink';
import Newsletter from '@/components/sections/Newsletter';
import { partners } from '@/data/partners';
import { sectors, sectorSlug, type Sector } from '@/data/sectors';

export interface SectorCaseStudy {
  title: string;
  href: string;
  image?: string;
  logo?: string;
}

const solutions = sectors.map(sector => sector.name);


interface Organisation {
  name: string;
  logo?: string;
  programmes: string[];
  links: { href: string; label: string }[];
}

// One card per organisation: the sector's programmes regrouped by who runs them. The logo comes
// from the partner list (data/partners.ts), or else from the organisation's case study. Order: featured, then
// organisations with a case study, then the rest, each in the order the owner listed them.
function organisations(sector: Sector, caseStudies: Record<string, SectorCaseStudy[]>) {
  const logoByHref = new Map(Object.values(caseStudies).flat().map(c => [c.href, c.logo]));
  const byName = new Map<string, Organisation>();
  const orphanProgrammes: string[] = [];
  for (const programme of sector.programmes ?? []) {
    if (programme.examples.length === 0) orphanProgrammes.push(programme.name);
    for (const { name, href } of programme.examples) {
      const org = byName.get(name) ?? { name, programmes: [], links: [] };
      byName.set(name, org);
      if (!org.programmes.includes(programme.name)) org.programmes.push(programme.name);
      if (!org.links.some(l => l.href === href)) {
        org.links.push({ href, label: href.startsWith('/resources/case-studies/') ? 'Read the case study' : 'Read the blog post' });
      }
      org.logo ??= partners.find(p => p.name === name)?.logo ?? logoByHref.get(href);
    }
  }
  const featured = sector.featured ?? [];
  const rank = (org: Organisation) => {
    const f = featured.findIndex(slug => org.links.some(l => l.href.endsWith(`/${slug}/`)));
    if (f >= 0) return f;
    return featured.length + (org.links.some(l => l.label === 'Read the case study') ? 0 : 1);
  };
  const orgs = [...byName.values()];
  for (const org of orgs) {
    org.links.sort((a, b) => (a.label === b.label ? 0 : a.label === 'Read the case study' ? -1 : 1));
    const type = (href: string) => href.split('/')[1];
    org.links.forEach((link, i) => { if (i > 0 && type(link.href) === type(org.links[i - 1].href)) link.label = link.label.replace('the', 'another'); });
  }
  // A case study can carry a supporting partner's logo (JNPCT's carries SEWA Rural's): when two
  // cards would show the same logo, only the organisation it belongs to keeps it
  for (const org of orgs) {
    const owner = partners.find(p => p.logo === org.logo)?.name;
    if (owner && owner !== org.name && orgs.some(o => o.name === owner)) org.logo = undefined;
  }
  return { orgs: orgs.sort((a, b) => rank(a) - rank(b)), orphanProgrammes };
}

export default function SolutionsClient({ caseStudies, sector }: { caseStudies: Record<string, SectorCaseStudy[]>; sector?: string }) {
  const router = useRouter();
  const activeTab = sector ?? solutions[0];

  // Older links: /solutions?sector=water-sanitation or ?solution=Water & Sanitation
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const solution = solutions.find(s => sectorSlug(s) === params.get('sector') || s === params.get('solution'));
    if (solution) router.replace(`/solutions/${sectorSlug(solution)}/`);
  }, [router]);

  const currentContent = sectors.find(sector => sector.name === activeTab) ?? sectors[0];
  const { orgs, orphanProgrammes } = organisations(currentContent, caseStudies);
  const stats = (currentContent.stats ?? []).filter(stat => stat.confirmed !== false);

  return (
    <>
      <Header />
      <main className="bg-white min-h-screen pt-[72px]">
        {/* Hero Section */}
        <section className="relative px-6 lg:px-16 xl:px-24 py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto">
            <h1 className="font-anek font-bold text-[14px] leading-[20px] text-[#fba57f] uppercase tracking-[0.5px] mb-8">
              Avni solutions for every sector
            </h1>

            {/* Mobile Horizontal Scroll */}
            <div className="lg:hidden overflow-x-auto pb-2 -mx-6 px-6 mb-8">
              <div className="flex gap-2 min-w-max">
                {solutions.map((solution) => (
                  <Link
                    key={solution}
                    href={`/solutions/${sectorSlug(solution)}/`}
                    scroll={false}
                    aria-current={activeTab === solution ? 'page' : undefined}
                    className={`px-4 py-2 rounded-full font-anek text-[15px] whitespace-nowrap transition-colors ${
                      activeTab === solution
                        ? 'bg-[#0b2540] text-white font-semibold'
                        : 'bg-white text-[#344054] border border-[#D0D5DD] font-medium'
                    }`}
                  >
                    {solution}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 lg:gap-12">
              {/* Sidebar - Solutions Tabs (Desktop Only) */}
              <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
                <nav className="bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.08)] p-6 space-y-2">
                  {solutions.map((solution) => (
                    <Link
                      key={solution}
                      href={`/solutions/${sectorSlug(solution)}/`}
                      scroll={false}
                      aria-current={activeTab === solution ? 'page' : undefined}
                      className={`block w-full text-left px-4 py-3 rounded-[10px] border-l-4 font-anek text-[16px] leading-[24px] transition-all ${
                        activeTab === solution
                          ? 'bg-[#E8F3EE] border-[#419372] font-bold text-[#1f5a43]'
                          : 'border-transparent font-medium text-[#5a6c7d] hover:bg-[#f7f9fc] hover:text-[#0a1f3d]'
                      }`}
                    >
                      {solution}
                    </Link>
                  ))}
                </nav>
              </aside>

              {/* Right side: headline, the text, impact numbers, then the organisations running
                  programmes on Avni (one card each, then the demo card) */}
              <div className="space-y-6">
                {currentContent.headline && (
                  <h2 className="font-anek font-bold text-[24px] lg:text-[30px] leading-[1.25] text-[#0a1f3d]">
                    {currentContent.headline}
                  </h2>
                )}
                {currentContent.description.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-noto text-[16px] lg:text-[17px] leading-[1.75] text-[#4a5568]"
                  >
                    {paragraph}
                  </p>
                ))}

                {stats.length > 0 && (
                  <div className="pt-2">
                    <h2 className="font-anek font-bold text-[20px] lg:text-[22px] text-[#0a1f3d] mb-4">
                      Impact at a glance
                    </h2>
                    <ul className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${stats.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                      {stats.map(stat => (
                        <li key={stat.value + stat.label} className="rounded-[16px] bg-[#E8F3EE] p-5 flex flex-col">
                          <span className="font-anek font-bold text-[32px] lg:text-[36px] leading-none text-[#2a7559]">{stat.value}</span>
                          <span className="mt-2 font-noto text-[15px] leading-[1.5] text-[#0a1f3d]">{stat.label}</span>
                          <span className="mt-auto pt-3 font-noto text-[13px] text-[#5a6c7d]">
                            Source:{' '}
                            {stat.href ? (
                              <Link href={stat.href} className="underline decoration-[#419372]/40 underline-offset-2 hover:text-[#1f5a43]">{stat.source}</Link>
                            ) : stat.source}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2">
                  {orgs.length > 0 && (
                    <h2 className="font-anek font-bold text-[20px] lg:text-[22px] text-[#0a1f3d] mb-4">
                      Programmes running on Avni
                    </h2>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {orgs.map(org => (
                      <div key={org.name} className="bg-white rounded-[16px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.08)] flex flex-col">
                        {org.logo && (
                          <div className="relative h-14 w-36 mb-4">
                            <Image src={org.logo} alt="" fill className="object-contain object-left" sizes="144px" loading="lazy" />
                          </div>
                        )}
                        <h3 className="font-anek font-bold text-[18px] lg:text-[19px] leading-[1.3] text-[#0a1f3d] mb-3">{org.name}</h3>
                        <ul className="flex flex-wrap gap-2 mb-4">
                          {org.programmes.map(name => (
                            <li key={name} className="rounded-full bg-[#E8F3EE] px-3 py-1 font-noto text-[13px] leading-[1.4] text-[#1f5a43]">{name}</li>
                          ))}
                        </ul>
                        <div className="mt-auto space-y-1">
                          {org.links.map(link => (
                            <Link key={link.href} href={link.href} className="block font-anek font-semibold text-[15px] text-[#419372] hover:text-[#1f5a43]">
                              {link.label} &gt;
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* Demo card */}
                    <BookDemoLink className="group bg-[#f7f9fc] rounded-[16px] p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.1)] transition-all min-h-[220px]">
                      <div className="space-y-2">
                        <h3 className="font-anek font-bold text-[18px] lg:text-[19px] leading-[1.3] text-[#0a1f3d]">
                          Want To Know If Avni Fits Your {activeTab} Programme?
                        </h3>
                        <p className="font-noto text-[15px] leading-[1.5] text-[#5a6c7d]">
                          See it with a programme like yours in a one-hour demo
                        </p>
                      </div>
                      <span className="inline-flex items-center px-6 py-2.5 bg-[#419372] text-white rounded-full font-anek font-semibold text-[15px] group-hover:bg-[#357a5e] transition-colors">
                        Book a demo
                      </span>
                    </BookDemoLink>
                  </div>

                  {orphanProgrammes.length > 0 && (
                    <p className="mt-6 font-noto text-[15px] leading-[1.6] text-[#4a5568]">
                      <span className="font-semibold text-[#0a1f3d]">Also run on Avni:</span> {orphanProgrammes.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
