/**
 * One sector's Solutions page, e.g. /solutions/healthcare/, with its own title and description
 * so it can be found in search
 */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SolutionsClient from '@/components/solutions/SolutionsClient';
import { sectors, sectorSlug } from '@/data/sectors';
import { caseStudiesBySector } from '../caseStudies';

const find = (slug: string) => sectors.find(s => sectorSlug(s.name) === slug);

export function generateStaticParams() {
  return sectors.map(s => ({ sector: sectorSlug(s.name) }));
}

export async function generateMetadata({ params }: { params: Promise<{ sector: string }> }): Promise<Metadata> {
  const sector = find((await params).sector);
  if (!sector) return {};
  const first = sector.description[0] ?? '';
  const description = sector.seoDescription ?? (first.length <= 155 ? first : first.slice(0, 155).replace(/\s\S*$/, '') + '…');
  const title = sector.seoTitle ?? `Avni for ${sector.name} Programmes | Avni`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/solutions/${sectorSlug(sector.name)}/` },
    openGraph: { title, description },
  };
}

export default async function SectorPage({ params }: { params: Promise<{ sector: string }> }) {
  const sector = find((await params).sector);
  if (!sector) notFound();
  return <SolutionsClient caseStudies={await caseStudiesBySector()} sector={sector.name} />;
}
