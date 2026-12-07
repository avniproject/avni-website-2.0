/**
 * Blog Post Page Template
 * Dynamic route for individual blog posts with full SEO optimization
 */

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import AuthorBox from '@/components/blog/AuthorBox';
import { getPostAuthors } from '@/lib/authors';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getBlogBySlug, getAllBlogSlugs, getAllBlogs } from '@/lib/markdown';
import { seoDescription } from '@/lib/seo/description';
import { BlogPostingSchema } from '@/components/seo/StructuredData';

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  const shareImage = blog.frontmatter.image || '/og-image.jpg';
  const description = seoDescription(blog.frontmatter.description, blog.htmlContent);

  return {
    title: blog.frontmatter.title,
    description,
    keywords: blog.frontmatter.tags || [],
    alternates: { canonical: `/blog/${blog.slug}/` },
    openGraph: {
      title: blog.frontmatter.title,
      description,
      url: `/blog/${blog.slug}`,
      type: 'article',
      publishedTime: blog.frontmatter.date,
      authors: [blog.frontmatter.author || 'Avni Team'],
      images: [
        {
          url: shareImage,
          alt: blog.frontmatter.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.frontmatter.title,
      description,
      images: [shareImage],
    },
  };
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const { frontmatter, htmlContent } = blog;

  // Read next: three posts that share the most tags with this one, then the same category, then the closest in date
  const tags = new Set(frontmatter.tags || []);
  const posted = new Date(frontmatter.date).getTime();
  const readNext = (await getAllBlogs())
    .filter(b => b.slug !== blog.slug)
    .map(b => ({ b, score: (b.frontmatter.tags || []).filter(t => tags.has(t)).length * 2 + (b.frontmatter.category === frontmatter.category ? 1 : 0) }))
    .sort((x, y) => y.score - x.score || Math.abs(new Date(x.b.frontmatter.date).getTime() - posted) - Math.abs(new Date(y.b.frontmatter.date).getTime() - posted))
    .slice(0, 3)
    .map(x => x.b);

  return (
    <>
      <BlogPostingSchema
        title={frontmatter.title}
        description={seoDescription(frontmatter.description, htmlContent)}
        url={`/blog/${blog.slug}/`}
        image={frontmatter.image || undefined}
        publishedAt={frontmatter.date}
        author={frontmatter.author}
        keywords={frontmatter.tags || []}
      />
      <Header />

      <main className="min-h-screen bg-white pt-[72px]">
        {/* Article Header */}
        <article className="max-w-4xl mx-auto px-6 py-12">
          {/* Category Badge */}
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-[#419372] text-white text-sm font-medium rounded-full">
              {frontmatter.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-anek font-bold text-4xl md:text-5xl lg:text-6xl text-[#0b2540] mb-4">
            {frontmatter.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">{frontmatter.author || 'Avni Team'}</span>
            </div>
            <span>•</span>
            <time dateTime={frontmatter.date}>
              {new Date(frontmatter.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            {frontmatter.readTime && (
              <>
                <span>•</span>
                <span>{frontmatter.readTime}</span>
              </>
            )}
          </div>

          {/* Featured Image */}
          {frontmatter.image && frontmatter.showCover && (
            <div className="relative aspect-video w-full mb-12 rounded-xl overflow-hidden">
              <Image
                src={frontmatter.image}
                alt={frontmatter.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              />
            </div>
          )}

          {/* Content */}
          <div
            className="article-body prose prose-lg max-w-none
              prose-headings:font-anek prose-headings:font-bold prose-headings:text-[#0b2540]
              prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4
              prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
              prose-strong:text-gray-900 prose-strong:font-semibold
              prose-ul:my-6 prose-ol:my-6
              prose-li:text-gray-700 prose-li:mb-2
              prose-img:rounded-lg
              prose-code:text-[#419372] prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
              prose-blockquote:border-l-4 prose-blockquote:border-[#FFD84D] prose-blockquote:pl-4 prose-blockquote:italic"
            dangerouslySetInnerHTML={{ __html: htmlContent || '' }}
          />

          {/* Tags */}
          {frontmatter.tags && frontmatter.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="font-anek font-semibold text-lg text-gray-900 mb-4">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {frontmatter.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <AuthorBox authors={getPostAuthors(frontmatter.author)} />

          {/* Share Buttons */}
          <div className="mt-8 flex items-center gap-4">
            <span className="font-medium text-gray-900">Share:</span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(frontmatter.title)}&url=${encodeURIComponent(`https://avniproject.org/blog/${blog.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#419372] transition-colors"
            >
              Twitter
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://avniproject.org/blog/${blog.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#419372] transition-colors"
            >
              LinkedIn
            </a>
          </div>

          {/* Read next */}
          {readNext.length > 0 && (
            <nav aria-label="Read next" className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="font-anek font-bold text-2xl text-[#0b2540] mb-5">Read Next</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {readNext.map(b => (
                  <li key={b.slug}>
                    <Link href={`/blog/${b.slug}/`} className="block h-full rounded-xl border border-gray-200 p-4 hover:border-[#419372] hover:shadow-sm transition-all">
                      <span className="block font-noto text-xs text-gray-500 mb-1">
                        {new Date(b.frontmatter.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}
                      </span>
                      <span className="block font-anek font-semibold text-base leading-snug text-[#0b2540]">{b.frontmatter.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Back to Blog */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#419372] hover:text-[#357a5e] font-medium transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back to Blog
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
