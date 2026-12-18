import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Sparkles,
  Clock,
  Eye,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { blogs } from "@/data/blog-data";
import { TableOfContents } from "@/components/blog-content/TableOfContents";
import { RelatedPosts } from "@/components/blog-content/RealetedPost";
import { BlogContent } from "@/components/blog-content/blog-content";
import { BlogAudioPlayer } from "@/components/blog-content/BlogAudioPlayer";
import { BlogAISummarize } from "@/components/blog-content/BlogAISummarize";
import { sanitizeAutoLinks } from "@/lib/utils";
import { ShareSaveButtons } from "@/components/blog-content/ShareSaveButtons";
import { Footer } from "@/components/layout/footer";
import { BlogViewCounter } from "@/components/blog-content/BlogViewCounter";
import LeadFormCard from "@/components/form/lead-form-card";
import { ScrollToTopButton } from "@/components/blog-content/ScrollToTopButton";
import { cache } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const pageMaxWidth = "1264px";

function parseHtmlContent(html: string) {
  const headings: { id: string; text: string; level: number }[] = [];
  let index = 0;

  const modifiedHtml = html.replace(
    /<(h[123])([^>]*)>([\s\S]*?)<\/h[123]>/gi,
    (match, tag, attrs, content) => {
      const text = content.replace(/<\/?[^>]+(>|$)/g, "").trim();
      let id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "");

      if (!id) {
        id = `heading-${index++}`;
      } else {
        id = `${id}-${index++}`;
      }

      const tagLower = tag.toLowerCase();
      const level = tagLower === "h1" ? 1 : tagLower === "h2" ? 2 : 3;
      headings.push({ id, text, level });

      return `<${tag}${attrs} id="${id}">${content}</${tag}>`;
    },
  );

  return { html: modifiedHtml, headings };
}

function mapDbBlogToBlog(dbBlog: any) {
  if (Array.isArray(dbBlog.content)) {
    return dbBlog;
  }

  const { html, headings } = parseHtmlContent(
    sanitizeAutoLinks(dbBlog.content || ""),
  );

  let formattedDate = "Jun 8, 2026";
  if (dbBlog.createdAt) {
    try {
      formattedDate = new Date(dbBlog.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch (e) {
      formattedDate = dbBlog.createdAt;
    }
  }

  const plainText = (dbBlog.content || "").replace(/<\/?[^>]+(>|$)/g, "");
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  const readTimeVal = Math.max(1, Math.ceil(wordCount / 200));
  const readTime = `${readTimeVal} min read`;

  const imageSrc = dbBlog.imageUrl || "/blogs/top-career.png";
  const authorName = dbBlog.publisher || "eCampus Editorial Team";

  return {
    id: dbBlog.id || dbBlog._id || String(Math.random()),
    category: dbBlog.category || "General",
    title: dbBlog.title || "",
    imageSrc,
    imageAlt: dbBlog.imageAlt || dbBlog.title || "",
    mobileImageSrc: dbBlog.mobileImageUrl || "",
    mobileImageAlt: dbBlog.mobileImageAlt || dbBlog.imageAlt || dbBlog.title || "",
    excerpt: dbBlog.excerpt || "",
    description: dbBlog.excerpt || "",
    author: authorName,
    authorInitial: authorName.charAt(0).toUpperCase(),
    authorBio:
      "The eCampus editorial team researches and curates guidance on Indian higher education, online degrees, and career growth for students across India.",
    authorImage: dbBlog.publisherImage || "",
    date: formattedDate,
    readTime,
    reads: typeof dbBlog.view === "number" ? `${dbBlog.view} Reads` : "0 Reads",
    view: typeof dbBlog.view === "number" ? dbBlog.view.toLocaleString() : "0",
    slug: (dbBlog.url || dbBlog.slug || "").replace(/^\/+|\/+$/g, ""),
    tags: dbBlog.tags || [],
    headings,
    content: html,
  };
}

const getBlogBySlug = cache(async (slug: string) => {
  const apiUrl =
    process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  const cleanSlug = slug.replace(/^\/+|\/+$/g, "").toLowerCase().trim();

  try {
    const res = await fetch(
      `${apiUrl}/blogs/by-slug/${encodeURIComponent(cleanSlug)}`,
      {
        next: { revalidate: 30 },
      },
    );
    if (res.ok) {
      const dbBlog = await res.json();
      if (dbBlog && dbBlog.id) {
        if (dbBlog.status === "inactive") return null;
        return dbBlog;
      }
    }
  } catch (err) {
    console.error("Error fetching single blog from API:", err);
  }

  const mockMatched = blogs.find(
    (item) => item.slug.trim().toLowerCase() === cleanSlug,
  );
  return mockMatched || null;
});

const getRelatedBlogs = cache(async () => {
  const apiUrl =
    process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${apiUrl}/blogs/related/posts`, {
      next: { revalidate: 30 },
    });
    if (res.ok) {
      const dbBlogs = await res.json();
      if (Array.isArray(dbBlogs) && dbBlogs.length > 0) {
        const activeBlogs = dbBlogs.filter(
          (blog: any) => blog.status !== "inactive",
        );
        return activeBlogs.map(mapDbBlogToBlog);
      }
    }
  } catch (err) {
    console.error("Error fetching related blogs:", err);
  }
  return blogs.slice(0, 4);
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rawBlog = await getBlogBySlug(slug);
  if (!rawBlog) {
    return {
      title: "Blog Not Found",
    };
  }

  const blog = mapDbBlogToBlog(rawBlog);
  const seo = rawBlog.seoSettings || {};

  const title = seo.title || blog.title;
  const description = seo.description || blog.excerpt || blog.description;
  const keywords = seo.tags || (blog.tags ? blog.tags.join(", ") : "");

  const indexing = seo.indexing !== false;
  const crawl = seo.crawl !== false;

  return {
    title,
    description,
    keywords,
    robots: {
      index: indexing,
      follow: crawl,
    },
    alternates: {
      canonical: seo.rewriteUrl || `/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: rawBlog.createdAt,
      modifiedTime: rawBlog.updatedAt,
      images: [
        {
          url: blog.imageSrc,
        },
      ],
    },
  };
}

export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rawBlog = await getBlogBySlug(slug);

  if (!rawBlog) notFound();

  const blog = mapDbBlogToBlog(rawBlog);
  const relatedPosts = await getRelatedBlogs();
  const isDbBlog = typeof rawBlog.content === "string";

  return (
    <main className={`upgrad-blog-page ${poppins.className}`}>
      <BlogViewCounter blogId={blog.id} />

      {/* ========================================================= */}
      {/* DESKTOP / TABLET LAYOUT (lg:block)                        */}
      {/* ========================================================= */}
      <div className="hidden lg:block blog-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight className="breadcrumb-icon" />
          <Link href="/blog">Blog</Link>
          <ChevronRight className="breadcrumb-icon" />
          <span>{blog.category || "General"}</span>
          <ChevronRight className="breadcrumb-icon" />
          <strong>{blog.title}</strong>
        </nav>

        {/* Two Column Shell */}
        <section className="blog-two-column-layout">
          {/* LEFT COLUMN: SIDEBAR */}
          <aside className="blog-sidebar-col">
            {/* 1. Table of Contents Card (Non-collapsible / Full) */}
            <TableOfContents headings={blog.headings} collapsible={false} />

            {/* 2. Apply Now Form Card */}
            <LeadFormCard />
          </aside>

          {/* RIGHT COLUMN: BLOG DETAILS */}
          <article className="blog-content-col">
            {/* 1. Blog Main Title (Above Featured Image) */}
            <header className="blog-header-area">
              <h1 className="blog-header-title">{blog.title}</h1>
            </header>

            {/* 2. Featured Image (Full Uncropped Display in Standard 16:9 Framing) */}
            {blog.imageSrc ? (
              <figure className="blog-feature-image">
                <Image
                  src={blog.imageSrc}
                  alt={blog.imageAlt || blog.title}
                  width={1200}
                  height={675}
                  sizes="(max-width: 1024px) 100vw, 860px"
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: "520px",
                    objectFit: "contain",
                    display: "block",
                    borderRadius: "16px",
                  }}
                  priority
                />
              </figure>
            ) : null}

            {/* 3. Sleek Minimalist Desktop Metadata Bar */}
            <div className="blog-metadata-bar">
              <div className="meta-left-group">
                <div className="author-avatar">{blog.authorInitial}</div>
                <span className="author-name inline-flex items-center gap-1">
                  <span>By {blog.author}</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 fill-blue-50 shrink-0 stroke-[2.5]" />
                </span>
                <span className="meta-dot">•</span>
                <span className="meta-item">
                  <Clock className="meta-icon" />
                  <span>{blog.readTime}</span>
                </span>
                <span className="meta-dot">•</span>
                <span className="meta-item">
                  <Eye className="meta-icon" />
                  <span>{blog.view} views</span>
                </span>
                <span className="meta-dot">•</span>
                <span className="meta-item">
                  <Calendar className="meta-icon" />
                  <span>Updated {blog.date}</span>
                </span>
              </div>

              <ShareSaveButtons />
            </div>

            {/* Audio Version of the Blog Post */}
            <div className="mb-6">
              <BlogAudioPlayer
                title={blog.title}
                content={blog.content}
                description={blog.description}
                readTime={blog.readTime}
              />
            </div>

            {/* Summarize with AI tools (below the audio player) */}
            <div className="mb-6">
              <BlogAISummarize slug={slug} />
            </div>

            {/* 3. Blog Lead / Excerpt */}
            {blog.description && !isDbBlog && (
              <p className="blog-lead">{blog.description}</p>
            )}

            {/* 4. Complete Blog Body */}
            <BlogContent blog={blog} />
          </article>
        </section>

        {/* 5. Related Posts (Full Width Container Alignment with Sidebar Signup Form) */}
        <div className="related-wrap">
          <RelatedPosts posts={relatedPosts} currentPostId={blog.id} />
        </div>
      </div>

      {/* ========================================================= */}
      {/* MOBILE LAYOUT (< lg / lg:hidden) - ULTRA COMPACT & CLEAN  */}
      {/* Sequence: Featured Image -> Metadata Bar -> Title -> TOC -> Content */}
      {/* ========================================================= */}
      <div className="block lg:hidden blog-container">
        {/* Mobile Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight className="breadcrumb-icon" />
          <Link href="/blog">Blog</Link>
          <ChevronRight className="breadcrumb-icon" />
          <strong>{blog.title}</strong>
        </nav>

        <article className="mobile-blog-wrapper">
          {/* 1. Featured Image Banner (Full Uncropped Display) */}
          {blog.imageSrc ? (
            <figure className="mobile-featured-image">
              <picture className="block w-full">
                {blog.mobileImageSrc && (
                  <source media="(max-width: 640px)" srcSet={blog.mobileImageSrc} />
                )}
                <img
                  src={blog.imageSrc}
                  alt={blog.mobileImageAlt || blog.imageAlt || blog.title}
                  className="mobile-img-element"
                />
              </picture>
            </figure>
          ) : null}

          {/* 2. Ultra-Compact Single-Line Mobile Author & Share Bar */}
          <div className="mobile-single-line-bar">
            <div className="mobile-single-left">
              <div className="author-avatar-xs">{blog.authorInitial}</div>
              <span className="mobile-author-name inline-flex items-center gap-1 truncate">
                <span className="truncate">By {blog.author}</span>
                <CheckCircle2 className="h-3 w-3 text-blue-500 fill-blue-50 shrink-0 stroke-[2.5]" />
              </span>
              <span className="dot-sep">•</span>
              <span className="mobile-meta-badge shrink-0">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{blog.readTime}</span>
              </span>
              <span className="dot-sep">•</span>
              <span className="mobile-meta-badge shrink-0">
                <Eye className="w-3 h-3 text-slate-400" />
                <span>{blog.view}</span>
              </span>
            </div>
            <ShareSaveButtons className="mobile-share-pill" />
          </div>

          {/* 3. Blog Title Header */}
          <div className="mobile-title-block">
            <h1 className="mobile-blog-title">{blog.title}</h1>
          </div>

          {/* Audio Version of the Blog Post (Mobile) */}
          <div className="my-2">
            <BlogAudioPlayer
              title={blog.title}
              content={blog.content}
              description={blog.description}
              readTime={blog.readTime}
            />
          </div>

          {/* Summarize with AI tools (Mobile, below the audio player) */}
          <div className="mb-1">
            <BlogAISummarize slug={slug} />
          </div>

          {/* 4. Table of Contents (Collapsible on Mobile) */}
          <div className="mobile-toc-wrapper">
            <TableOfContents headings={blog.headings} collapsible={true} />
          </div>

          {/* 5. Blog Excerpt & Main Content */}
          {blog.description && !isDbBlog && (
            <div className="mobile-lead-box font-medium text-slate-700 leading-relaxed text-sm bg-red-50/40 p-3.5 rounded-xl border-l-3 border-red-500 my-1">
              {blog.description}
            </div>
          )}

          <BlogContent blog={blog} />

          {/* 6. Related Posts */}
          <div className="related-wrap">
            <RelatedPosts posts={relatedPosts} currentPostId={blog.id} />
          </div>
        </article>
      </div>

      <ScrollToTopButton />
      <Footer />

      <style>{`
        .upgrad-blog-page {
          min-height: 100vh;
          background: #ffffff;
          color: #111827;
        }

        .blog-container {
          width: min(${pageMaxWidth}, calc(100% - 24px));
          margin: 0 auto;
        }

        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 5px;
          min-width: 0;
          padding: 16px 0 20px;
          font-size: 11.5px;
          line-height: 1.4;
          color: #6b7280;
        }

        .breadcrumb a {
          color: #4b5563;
          text-decoration: none;
          flex-shrink: 0;
          transition: color 0.15s;
        }

        .breadcrumb a:hover {
          color: #ef233c;
        }

        .breadcrumb strong {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-weight: 600;
          color: #111827;
        }

        .breadcrumb-icon {
          width: 12px;
          height: 12px;
          color: #9ca3af;
          flex: 0 0 auto;
        }

        .blog-header-area {
          margin: 0 0 14px;
        }

        .blog-header-title {
          max-width: 100%;
          margin: 0;
          color: #0f172a;
          font-size: clamp(24px, 2.5vw, 30px);
          line-height: 1.25;
          font-weight: 800;
          letter-spacing: -0.015em;
        }

        /* Desktop Two Column Layout */
        .blog-two-column-layout {
          display: grid;
          grid-template-columns: 360px minmax(0, 1fr);
          gap: 40px;
          align-items: start;
          padding-bottom: 80px;
        }

        /* Left Sidebar Column */
        .blog-sidebar-col {
          position: sticky;
          top: 96px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          z-index: 20;
        }

        /* Long outlines scroll inside the card, so the whole Table of Contents stays on screen
           and follows the article (the highlighted heading is kept in view) */
        .blog-sidebar-col .toc-list {
          max-height: calc(100vh - 96px - 120px);
          overflow-y: auto;
          overflow-x: hidden;
          overscroll-behavior: contain;
          /* Still scrolls with the wheel / touchpad; the scrollbars are just hidden */
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .blog-sidebar-col .toc-list::-webkit-scrollbar {
          display: none;
        }

        .sidebar-apply-card {
          background: #ffffff;
          border: 1.5px solid #cbd5e1;
          border-radius: 16px;
          box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04);
          overflow: hidden;
          transition: all 0.2s ease;
        }

        .sidebar-apply-card:hover {
          border-color: #94a3b8;
          box-shadow: 0 8px 24px -4px rgba(15, 23, 42, 0.1);
        }

        /* Right Content Column */
        .blog-content-col {
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .blog-feature-image {
          width: 100%;
          margin: 0 0 20px;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.04);
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .blog-feature-image img {
          width: 100%;
          height: auto;
          max-height: 520px;
          object-fit: contain;
          display: block;
          border-radius: 16px;
        }

        /* Desktop Minimalist Metadata Bar */
        .blog-metadata-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0;
          border-top: 1px solid #f1f5f9;
          border-bottom: 1px solid #f1f5f9;
          margin-bottom: 24px;
        }

        .meta-left-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 13px;
          color: #475569;
        }

        .author-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 11.5px;
          flex-shrink: 0;
          box-shadow: 0 1px 3px rgba(239, 68, 68, 0.2);
        }

        .author-name {
          font-weight: 700;
          color: #0f172a;
        }

        .meta-dot {
          color: #cbd5e1;
          font-size: 12px;
        }

        .meta-item {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: #64748b;
          font-weight: 500;
        }

        .meta-icon {
          width: 13px;
          height: 13px;
          color: #94a3b8;
        }

        .blog-lead {
          margin: 0 0 24px;
          color: #334155;
          font-size: 17px;
          line-height: 1.7;
          font-weight: 400;
          white-space: pre-line;
        }

        .related-wrap {
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid #f1f5f9;
        }

        /* ========================================================= */
        /* ULTRA COMPACT & ELEGANT MOBILE STYLING (< 1024px)         */
        /* ========================================================= */
        .mobile-blog-wrapper {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-bottom: 50px;
        }

        .mobile-featured-image {
          width: 100%;
          margin: 0 0 10px;
          overflow: hidden;
          border-radius: 14px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.04);
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-img-element {
          width: 100%;
          height: auto;
          max-height: 420px;
          object-fit: contain;
          display: block;
          border-radius: 14px;
        }

        /* Ultra-Compact Single-Line Mobile Author & Share Bar */
        .mobile-single-line-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 6px 0;
          border-top: 1px solid #f1f5f9;
          border-bottom: 1px solid #f1f5f9;
          margin: 2px 0 4px;
          min-height: 32px;
        }

        .mobile-single-left {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
          overflow: hidden;
          font-size: 11.5px;
          color: #475569;
        }

        .author-avatar-xs {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 10px;
          flex-shrink: 0;
        }

        .mobile-author-name {
          font-weight: 700;
          color: #0f172a;
          white-space: nowrap;
        }

        .dot-sep {
          color: #cbd5e1;
          font-size: 10px;
          flex-shrink: 0;
        }

        .mobile-meta-badge {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          color: #64748b;
          font-weight: 500;
          white-space: nowrap;
        }

        .mobile-share-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          border-radius: 9999px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 2.5px 8px;
          font-size: 11px;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.15s ease;
        }

        .mobile-share-pill:hover {
          border-color: #fca5a5;
          background-color: #fef2f2;
          color: #dc2626;
        }

        .mobile-title-block {
          margin: 2px 0 4px;
        }

        .mobile-blog-title {
          margin: 0;
          color: #0f172a;
          font-size: clamp(18px, 5vw, 22px);
          line-height: 1.26;
          font-weight: 800;
          letter-spacing: -0.015em;
        }

        .mobile-toc-wrapper {
          margin: 2px 0 4px;
        }

        @media (max-width: 480px) {
          .mobile-blog-title {
            font-size: 19px;
          }
        }
      `}</style>
    </main>
  );
}
