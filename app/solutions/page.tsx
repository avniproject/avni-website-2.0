/**
 * Solutions Page
 * Opens on the first sector; each sector also has its own page at /solutions/<sector>/
 */

import SolutionsClient from '@/components/solutions/SolutionsClient';
import { caseStudiesBySector } from './caseStudies';

export default async function SolutionsPage() {
  return <SolutionsClient caseStudies={await caseStudiesBySector()} />;
}
