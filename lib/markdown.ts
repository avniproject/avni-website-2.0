/**
 * Markdown Utilities
 * Parse and process markdown files with frontmatter
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { FEATURED_CASE_STUDIES, FEATURED_BLOGS } from '@/config/featured-content';

const caseStudiesDirectory = path.join(process.cwd(), 'content/case-studies');
const blogsDirectory = path.join(process.cwd(), 'content/blogs');

export interface CaseStudyFrontmatter {
  title: string;
  slug: string;
  sector: string;
  logo?: string;
  image?: string; // listing thumbnail and share preview
  showCover?: boolean; // also show image as a banner at the top of the page
  featured?: boolean; // Optional - determined by centralized config
  description: string;
  date: string;
  author?: string;
  readTime?: string;
  tags?: string[];
}

export interface CaseStudy {
  slug: string;
  frontmatter: CaseStudyFrontmatter;
  content: string;
  htmlContent?: string;
}

// The CMS writes unquoted dates, which YAML parses as Date objects
function toDateString(value: unknown): string {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '');
}

function estimateReadTime(markdown: string): string {
  const words = markdown.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

// Article bodies can hold dozens of images; load them only as the reader scrolls
// The CMS saves authors as a list; older posts have a single name
function authorNames(author: unknown): string | undefined {
  if (Array.isArray(author)) return author.filter(Boolean).join(' & ') || undefined;
  return typeof author === 'string' && author ? author : undefined;
}

function lazyLoadImages(html: string): string {
  return html.replace(/<img (?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async" ');
}

// Links to other websites open in a new tab, so readers don't leave the post
function openExternalLinksInNewTab(html: string): string {
  return html.replace(/<a (?![^>]*\btarget=)([^>]*\bhref="https?:\/\/(?!(www\.)?avniproject\.org[/"])[^>]*)>/g,
    '<a target="_blank" rel="noopener noreferrer" $1>');
}

/**
 * Get all case study slugs
 */
export function getAllCaseStudySlugs(): string[] {
  try {
    const fileNames = fs.readdirSync(caseStudiesDirectory);
    return fileNames
      .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
      .map(fileName => fileName.replace(/\.(md|mdx)$/, ''));
  } catch (error) {
    console.error('Error reading case studies directory:', error);
    return [];
  }
}

/**
 * Get case study data by slug
 */
export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  try {
    const fullPath = path.join(caseStudiesDirectory, `${slug}.md`);
    
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Convert markdown to HTML
    const processedContent = await remark()
      .use(gfm) // tables, strikethrough, bare links
      .use(html, { sanitize: false })
      .process(content);
    const htmlContent = openExternalLinksInNewTab(lazyLoadImages(processedContent.toString()));

    // Determine featured status from centralized config
    const isFeatured = FEATURED_CASE_STUDIES.includes(data.title);

    return {
      slug,
      frontmatter: {
        ...data,
        featured: isFeatured, // Override with centralized config
        readTime: data.readTime || estimateReadTime(content), // posts written in the CMS don't set it
        date: toDateString(data.date),
        author: authorNames(data.author),
      } as CaseStudyFrontmatter,
      content,
      htmlContent,
    };
  } catch (error) {
    console.error(`Error reading case study ${slug}:`, error);
    return null;
  }
}

/**
 * Get all case studies
 */
export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  const slugs = getAllCaseStudySlugs();
  const caseStudies = await Promise.all(
    slugs.map(async (slug) => {
      const caseStudy = await getCaseStudyBySlug(slug);
      return caseStudy;
    })
  );

  // Filter out null values and sort by date (newest first)
  return caseStudies
    .filter((cs): cs is CaseStudy => cs !== null)
    .sort((a, b) => {
      return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
    });
}

/**
 * Get featured case study
 */
export async function getFeaturedCaseStudy(): Promise<CaseStudy | null> {
  const allCaseStudies = await getAllCaseStudies();
  // The configured featured case study, or else the most recent one
  return allCaseStudies.find(cs => cs.frontmatter.featured) ?? allCaseStudies[0] ?? null;
}

/**
 * Get non-featured case studies
 */
export async function getNonFeaturedCaseStudies(): Promise<CaseStudy[]> {
  const [allCaseStudies, featured] = await Promise.all([getAllCaseStudies(), getFeaturedCaseStudy()]);
  return allCaseStudies.filter(cs => cs.slug !== featured?.slug);
}

/**
 * Get case studies by sector
 */
export async function getCaseStudiesBySector(sector: string): Promise<CaseStudy[]> {
  const allCaseStudies = await getAllCaseStudies();
  return allCaseStudies.filter(cs => 
    cs.frontmatter.sector.toLowerCase() === sector.toLowerCase()
  );
}

/**
 * Search case studies by title or description
 */
export async function searchCaseStudies(query: string): Promise<CaseStudy[]> {
  const allCaseStudies = await getAllCaseStudies();
  const lowerQuery = query.toLowerCase();
  
  return allCaseStudies.filter(cs => 
    cs.frontmatter.title.toLowerCase().includes(lowerQuery) ||
    cs.frontmatter.description.toLowerCase().includes(lowerQuery) ||
    cs.frontmatter.sector.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get all unique sectors
 */
export async function getAllSectors(): Promise<string[]> {
  const allCaseStudies = await getAllCaseStudies();
  const sectors = allCaseStudies.map(cs => cs.frontmatter.sector);
  return Array.from(new Set(sectors)).sort();
}

// ============================================================================
// BLOG FUNCTIONS
// ============================================================================

export interface BlogFrontmatter {
  title: string;
  slug: string;
  category: string;
  image?: string; // listing thumbnail and share preview
  showCover?: boolean; // also show image as a banner at the top of the post
  imagePosition?: 'top' | 'center' | 'bottom'; // which part of image the listing card shows
  featured?: boolean; // Optional - determined by centralized config
  description: string;
  date: string;
  author?: string;
  readTime?: string;
  tags?: string[];
  sectors?: string[]; // sectors the post is about, for the blog's sector filter
}

export interface Blog {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
  htmlContent?: string;
}

/**
 * Get all blog slugs
 */
export function getAllBlogSlugs(): string[] {
  try {
    if (!fs.existsSync(blogsDirectory)) {
      fs.mkdirSync(blogsDirectory, { recursive: true });
      return [];
    }
    const fileNames = fs.readdirSync(blogsDirectory);
    return fileNames
      .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
      .map(fileName => fileName.replace(/\.(md|mdx)$/, ''));
  } catch (error) {
    console.error('Error reading blogs directory:', error);
    return [];
  }
}

/**
 * Get blog data by slug
 */
export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  try {
    const fullPath = path.join(blogsDirectory, `${slug}.md`);
    
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Convert markdown to HTML
    const processedContent = await remark()
      .use(gfm) // tables, strikethrough, bare links
      .use(html, { sanitize: false })
      .process(content);
    const htmlContent = openExternalLinksInNewTab(lazyLoadImages(processedContent.toString()));

    // Determine featured status from centralized config
    const isFeatured = FEATURED_BLOGS.includes(data.title);

    return {
      slug,
      frontmatter: {
        ...data,
        featured: isFeatured, // Override with centralized config
        readTime: data.readTime || estimateReadTime(content), // posts written in the CMS don't set it
        date: toDateString(data.date),
        author: authorNames(data.author),
      } as BlogFrontmatter,
      content,
      htmlContent,
    };
  } catch (error) {
    console.error(`Error reading blog ${slug}:`, error);
    return null;
  }
}

/**
 * Get all blogs
 */
// Built once per build: every post page reads the full list for its "Read next" links
let allBlogs: Promise<Blog[]> | null = null;

export function getAllBlogs(): Promise<Blog[]> {
  allBlogs ??= loadAllBlogs();
  return allBlogs;
}

async function loadAllBlogs(): Promise<Blog[]> {
  const slugs = getAllBlogSlugs();
  const blogs = await Promise.all(
    slugs.map(async (slug) => {
      const blog = await getBlogBySlug(slug);
      return blog;
    })
  );

  // Filter out null values and sort by date (newest first)
  return blogs
    .filter((blog): blog is Blog => blog !== null)
    .sort((a, b) => {
      return new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime();
    });
}

/**
 * Get featured blog (only one should be featured)
 */
export async function getFeaturedBlog(): Promise<Blog | null> {
  const allBlogs = await getAllBlogs();
  // The configured featured blog, or else the most recent one
  return allBlogs.find(blog => blog.frontmatter.featured) ?? allBlogs[0] ?? null;
}

/**
 * Get non-featured blogs
 */
export async function getNonFeaturedBlogs(): Promise<Blog[]> {
  const [allBlogs, featured] = await Promise.all([getAllBlogs(), getFeaturedBlog()]);
  return allBlogs.filter(blog => blog.slug !== featured?.slug);
}

/**
 * Get blogs by category
 */
export async function getBlogsByCategory(category: string): Promise<Blog[]> {
  const allBlogs = await getAllBlogs();
  return allBlogs.filter(blog => 
    blog.frontmatter.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Search blogs by title or description
 */
export async function searchBlogs(query: string): Promise<Blog[]> {
  const allBlogs = await getAllBlogs();
  const lowerQuery = query.toLowerCase();
  
  return allBlogs.filter(blog => 
    blog.frontmatter.title.toLowerCase().includes(lowerQuery) ||
    blog.frontmatter.description.toLowerCase().includes(lowerQuery) ||
    blog.frontmatter.category.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Get all unique blog categories
 */
export async function getAllBlogCategories(): Promise<string[]> {
  const allBlogs = await getAllBlogs();
  const categories = allBlogs.map(blog => blog.frontmatter.category);
  return Array.from(new Set(categories)).sort();
}
