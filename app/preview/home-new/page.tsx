/**
 * Homepage preview (not linked, not indexed): the current homepage's design, with the storyline
 * from the UI/UX expert's Framer draft: the obstacles NGOs face, how Avni solves them, four
 * steps to go digital, the kinds of work Avni supports, then stories from the field.
 */

import dynamic from 'next/dynamic';
import { Metadata } from 'next';
import Header from "@/components/layout/Header";
import AnnouncementBanner from "@/components/layout/AnnouncementBanner";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import { OrganizationSchema, WebsiteSchema, SoftwareApplicationSchema } from '@/components/seo/StructuredData';
import { getAllCaseStudies } from '@/lib/markdown';
import { sectors } from '@/data/sectors';
import type { ImpactStory } from '@/components/sections/ImpactStories';
import Obstacles from '@/components/sections/story/Obstacles';
import HowAvniSolves from '@/components/sections/story/HowAvniSolves';
import GoDigitalSteps from '@/components/sections/story/GoDigitalSteps';
import UseCases from '@/components/sections/story/UseCases';

export const metadata: Metadata = {
  title: 'Homepage preview: the storyline | Avni',
  robots: { index: false, follow: false },
};


// Dynamic imports for below-the-fold components
const TrustedBy = dynamic(() => import("@/components/sections/TrustedBy"), {
  loading: () => <div className="h-32" />
});
const ImpactStories = dynamic(() => import("@/components/sections/ImpactStories"), {
  loading: () => <div className="h-screen" />
});
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"), {
  loading: () => <div className="h-screen" />
});
const CTASection = dynamic(() => import("@/components/sections/CTASection"), {
  loading: () => <div className="h-screen" />
});
const Newsletter = dynamic(() => import("@/components/sections/Newsletter"), {
  loading: () => <div className="h-screen" />
});

// A case study's summary, cut at the last full sentence within about 260 characters
function summarise(text: string, max = 260) {
  const clean = text.replace(/\s+/g, ' ').replace(/^[-*]\s*/, '').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const end = cut.lastIndexOf('. ');
  return end > max / 2 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…';
}

// One story per sector, in the Solutions page's order: that sector's latest case study
async function getImpactStories(): Promise<ImpactStory[]> {
  const caseStudies = await getAllCaseStudies(); // newest first
  return sectors.flatMap(({ name }) => {
    const latest = caseStudies.find(cs => cs.frontmatter.sector === name);
    if (!latest) return [];
    const { frontmatter, slug, htmlContent } = latest;
    // Some imported summaries were cut off mid-word ("..."); use the story's opening instead
    const description = frontmatter.description || '';
    const opening = (htmlContent ?? '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
    return [{
      sector: name,
      title: frontmatter.title,
      summary: summarise(/(\.\.\.|…)\s*$/.test(description) || !description ? opening : description),
      href: `/resources/case-studies/${slug}/`,
      image: frontmatter.image,
      logo: frontmatter.logo,
    }];
  });
}

export default async function HomeStoryPreview() {
  const impactStories = await getImpactStories();
  return (
    <>
      {/* Structured Data for SEO */}
      <OrganizationSchema />
      <WebsiteSchema />
      <SoftwareApplicationSchema />
      
      <Header />
      <AnnouncementBanner />
      <main>
        <Hero />
        <TrustedBy recognitions />
        <Obstacles />
        <HowAvniSolves />
        <GoDigitalSteps />
        <UseCases />
        <ImpactStories stories={impactStories} title="Stories From The Field" />
        {/* a frontline worker's voice alongside a founder and doctors */}
        <Testimonials ids={['calcutta-kids', 'sewa-rural-leads', 'project-potential']} />
        <CTASection />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
