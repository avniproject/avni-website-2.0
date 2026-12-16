/**
 * /content-index.json: every published blog post and case study, built with the site.
 * The Google Apps Script (integrations/google) reads it hourly to spot new posts and to match
 * Google Analytics views to titles for the Looker Studio report.
 */
import { getAllBlogs, getAllCaseStudies } from '@/lib/markdown';

export const dynamic = 'force-static';

export async function GET() {
  const [blogs, caseStudies] = await Promise.all([getAllBlogs(), getAllCaseStudies()]);
  const items = [
    ...blogs.map((b) => ({
      type: 'blog',
      path: `/blog/${b.slug}/`,
      title: b.frontmatter.title,
      date: String(b.frontmatter.date).slice(0, 10),
      author: b.frontmatter.author ?? '',
      topic: b.frontmatter.category ?? '',
    })),
    ...caseStudies.map((c) => ({
      type: 'case-study',
      path: `/resources/case-studies/${c.slug}/`,
      title: c.frontmatter.title,
      date: String(c.frontmatter.date).slice(0, 10),
      author: c.frontmatter.author ?? '',
      topic: c.frontmatter.sector ?? '',
    })),
  ];
  return Response.json({ count: items.length, items });
}
