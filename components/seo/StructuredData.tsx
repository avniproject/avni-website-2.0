/**
 * Structured Data Component
 * Renders JSON-LD structured data for SEO
 */

interface StructuredDataProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

// Written straight into the page HTML (not added later by JavaScript), so search engines see it at once
export default function StructuredData({ data }: StructuredDataProps) {
  const jsonLd = Array.isArray(data) ? data : [data];
  return (
    <>
      {jsonLd.map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }} />
      ))}
    </>
  );
}

const SITE = 'https://avniproject.org';
const PUBLISHER = {
  '@type': 'Organization',
  name: 'Samanvay Foundation',
  url: 'https://www.samanvayfoundation.org',
  logo: { '@type': 'ImageObject', url: `${SITE}/logos/avni-logo.png` },
};
const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE}${path}`);

/**
 * Organization Schema
 */
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Avni',
    url: SITE,
    logo: `${SITE}/logos/avni-logo.png`,
    foundingDate: '2016',
    description: 'Avni is an open-source app NGO frontline teams use for data collection, case management and programme monitoring. Built by Samanvay Foundation.',
    email: 'avnisupport@samanvayfoundation.org',
    parentOrganization: PUBLISHER,
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
    sameAs: [
      'https://github.com/avniproject',
      'https://www.linkedin.com/showcase/avniproject/',
      'https://www.youtube.com/@avniproject',
      'https://x.com/avniproject',
      'https://www.facebook.com/avniproject',
      'https://www.digitalpublicgoods.net/r/avni',
    ],
  };

  return <StructuredData data={schema} />;
}

/**
 * Website Schema
 */
export function WebsiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Avni',
    url: 'https://avniproject.org',
    description: 'The open-source app for NGO frontline teams',
    publisher: PUBLISHER,
  };

  return <StructuredData data={schema} />;
}

/**
 * Blog post or case study (Article): headline, date, author and picture, so search results can
 * show them
 */
export function BlogPostingSchema(props: {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  keywords?: string[];
  type?: 'BlogPosting' | 'Article';
}) {
  const { title, description, url, image = '/og-image.jpg', publishedAt, updatedAt, author, keywords = [], type = 'BlogPosting' } = props;
  // "Om Bhardwaj, Vinay Venu" is two people; "Siddhant Singh, Project Tech4Dev" is a person and their organisation
  const people = (author || '').split(/&| and /).flatMap(part => {
    const [first, ...rest] = part.split(',').map(x => x.trim());
    return [first, ...rest.filter(x => /^[A-Z][a-z.]+( [A-Z][a-z.]+)+$/.test(x))];
  }).filter(a => a && !/team/i.test(a));
  const schema = {
    '@context': 'https://schema.org',
    '@type': type,
    headline: title,
    description,
    image: absolute(image),
    url: absolute(url),
    mainEntityOfPage: absolute(url),
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    author: people.length ? people.map(name => ({ '@type': 'Person', name })) : { '@type': 'Organization', name: 'Avni team', url: SITE },
    publisher: PUBLISHER,
    ...(keywords.length ? { keywords: keywords.join(', ') } : {}),
  };

  return <StructuredData data={schema} />;
}

/**
 * Breadcrumb Schema
 */
export function BreadcrumbSchema(props: {
  items: Array<{ name: string; url: string }>;
}) {
  const { items } = props;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.url),
    })),
  };

  return <StructuredData data={schema} />;
}

/**
 * FAQ Schema
 */
export function FAQSchema(props: {
  faqs: Array<{ question: string; answer: string }>;
}) {
  const { faqs } = props;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
      },
    })),
  };

  return <StructuredData data={schema} />;
}

/**
 * Software Application Schema (for Avni platform)
 */
export function SoftwareApplicationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Avni',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Android, Web',
    url: SITE,
    downloadUrl: 'https://play.google.com/store/apps/details?id=com.openchsclient',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    description: 'Open-source app for NGO frontline teams: collect data on the phone, even offline, follow up every person, and see programme progress live.',
    license: 'https://www.gnu.org/licenses/agpl-3.0.html',
    author: PUBLISHER,
  };

  return <StructuredData data={schema} />;
}
