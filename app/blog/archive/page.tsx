/**
 * All blog posts, by year
 * A plain list linking to every post. The blog page shows posts a few at a time with buttons,
 * which search engines can't follow; this page gives every post a link, and helps readers find
 * older posts.
 */

import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { getAllBlogs } from '@/lib/markdown';

export const metadata: Metadata = {
  title: 'All Blog Posts by Year',
  description: 'Every post on the Avni blog since 2019, by year: stories from NGOs using Avni, field visits, conferences, releases and technical notes.',
  alternates: { canonical: '/blog/archive/' },
};

export default async function BlogArchivePage() {
  const blogs = await getAllBlogs(); // newest first
  const years = new Map<string, typeof blogs>();
  for (const b of blogs) {
    const year = String(new Date(b.frontmatter.date).getFullYear());
    years.set(year, [...(years.get(year) || []), b]);
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-[72px]">
        <Section spacing="sm" className="bg-white py-8 md:py-12">
          <Container>
            <div className="max-w-3xl mx-auto">
              <p className="font-anek font-semibold tracking-wide text-sm leading-tight text-[#B8481F] uppercase mb-3">
                <Link href="/blog/" className="hover:underline">Avni Blog</Link>
              </p>
              <h1 className="font-anek font-bold text-3xl md:text-5xl leading-tight text-[#0b2540] mb-3">All Posts by Year</h1>
              <p className="font-noto text-base md:text-lg text-[#475467]">{blogs.length} posts since {[...years.keys()].pop()}.</p>
            </div>
          </Container>
        </Section>

        <Section spacing="sm" className="bg-white pb-16">
          <Container>
            <div className="max-w-3xl mx-auto space-y-10">
              {[...years.entries()].map(([year, posts]) => (
                <section key={year} aria-labelledby={`y${year}`}>
                  <h2 id={`y${year}`} className="font-anek font-bold text-2xl text-[#0b2540] border-b border-gray-200 pb-2 mb-3">{year}</h2>
                  <ul className="divide-y divide-gray-100">
                    {posts.map(b => (
                      <li key={b.slug} className="flex gap-4 py-2.5">
                        <span className="flex-shrink-0 w-14 font-noto text-sm text-gray-500">
                          {new Date(b.frontmatter.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                        </span>
                        <Link href={`/blog/${b.slug}/`} className="font-noto text-[15px] text-[#0b2540] hover:text-[#419372] hover:underline">
                          {b.frontmatter.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
