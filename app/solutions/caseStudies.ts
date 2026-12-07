// Each sector's case studies, read from content/case-studies, for the Solutions pages
import type { SectorCaseStudy } from '@/components/solutions/SolutionsClient';
import { getAllCaseStudies } from '@/lib/markdown';

export async function caseStudiesBySector(): Promise<Record<string, SectorCaseStudy[]>> {
  const bySector: Record<string, SectorCaseStudy[]> = {};
  for (const { slug, frontmatter } of await getAllCaseStudies()) {
    if (!frontmatter.sector) continue;
    (bySector[frontmatter.sector] ??= []).push({
      title: frontmatter.title,
      href: `/resources/case-studies/${slug}/`,
      image: frontmatter.image,
      logo: frontmatter.logo,
    });
  }
  return bySector;
}
