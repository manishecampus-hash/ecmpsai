import { Poppins } from "next/font/google";
import { blogs } from "@/data/blog-data";
import BlogHero from "@/components/blog/blog-hero";
import BlogCategories from "@/components/blog/blog-categories";
import { Footer } from "@/components/layout/footer";

export const dynamic = "force-dynamic";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

function mapDbBlogToBlog(dbBlog: any) {
  if (Array.isArray(dbBlog.content)) {
    return dbBlog; // already a mock blog object
  }

  // Format date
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

  // Calculate read time
  let readTime = dbBlog.readTime || "3 min read";
  if (dbBlog.content) {
    const plainText = dbBlog.content.replace(/<\/?[^>]+(>|$)/g, "");
    const wordCount = plainText.split(/\s+/).filter(Boolean).length;
    const readTimeVal = Math.max(1, Math.ceil(wordCount / 200));
    readTime = `${readTimeVal} min read`;
  }

  // Fallback image
  const rawImg = String(dbBlog.imageUrl || "").trim();
  const imageSrc =
    rawImg.startsWith("http://") || rawImg.startsWith("https://") || rawImg.startsWith("/")
      ? rawImg
      : "/blogs/top-career.png";
  const rawMobileImg = String(dbBlog.mobileImageUrl || "").trim();
  const mobileImageSrc =
    rawMobileImg.startsWith("http://") ||
    rawMobileImg.startsWith("https://") ||
    rawMobileImg.startsWith("/")
      ? rawMobileImg
      : "";

  return {
    id: dbBlog.id || dbBlog._id || String(Math.random()),
    category: (dbBlog.category || "General").trim(),
    title: dbBlog.title || "",
    imageSrc,
    imageAlt: dbBlog.imageAlt || dbBlog.title || "",
    mobileImageSrc,
    mobileImageAlt: dbBlog.mobileImageAlt || dbBlog.imageAlt || dbBlog.title || "",
    excerpt: dbBlog.excerpt || "",
    description: dbBlog.excerpt || "", // use excerpt as description/lead paragraph
    author: dbBlog.publisher || "eCampus Team",
    authorBio: "The eCampus editorial team researches and curates guidance on Indian higher education, online degrees, and career growth for students across India.",
    authorImage: dbBlog.publisherImage || "",
    date: formattedDate,
    readTime,
    reads: typeof dbBlog.view === "number" ? `${dbBlog.view} Reads` : "0 Reads",
    view: typeof dbBlog.view === "number" ? String(dbBlog.view) : "0",
    slug: (dbBlog.url || dbBlog.slug || "").replace(/^\/+|\/+$/g, ""),
    tags: dbBlog.tags || [],
    headings: [],
    content: "",
    inCarousel: dbBlog.inCarousel || false,
    carouselOrder: typeof dbBlog.carouselOrder === "number" ? dbBlog.carouselOrder : 999,
    updatedAt: dbBlog.updatedAt || "",
    createdAt: dbBlog.createdAt || "",
  };
}

async function getBlogs() {
  const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${apiUrl}/blogs?summary=true`, {
      cache: "no-store",
    });
    if (res.ok) {
      const dbBlogs = await res.json();
      if (Array.isArray(dbBlogs) && dbBlogs.length > 0) {
        const activeBlogs = dbBlogs.filter((blog: any) => blog.status !== "inactive");
        return activeBlogs.map(mapDbBlogToBlog);
      }
    }
  } catch (err) {
    console.error("Error fetching blogs for list page:", err);
  }
  return blogs; // fallback to mock blogs
}

export default async function BlogPage() {
    const allBlogs = await getBlogs();
    
    // Sort all blogs by updatedAt latest first (falling back to createdAt or mock date)
    const sortedAllBlogs = [...allBlogs].sort((a, b) => {
      const dateA = new Date(a.updatedAt || a.createdAt || (a as any).date || 0).getTime();
      const dateB = new Date(b.updatedAt || b.createdAt || (b as any).date || 0).getTime();
      return dateB - dateA;
    });

    // Filter and sort blogs configured for the slider/carousel in CMS
    const sliderBlogs = allBlogs
        .filter((blog: any) => blog.inCarousel)
        .sort((a: any, b: any) => (a.carouselOrder || 999) - (b.carouselOrder || 999));
        
    // Fallback to first 4 blogs if none are set in the slider carousel
    const blogsToShow = sliderBlogs.length > 0 ? sliderBlogs : sortedAllBlogs.slice(0, 4);
    const featuredBlog = blogsToShow[0] ?? allBlogs[0];

    return (
        <main className={`min-h-screen bg-white text-gray-700 ${poppins.className}`}>
            {/* Page Header Title */}
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 pt-6 pb-2 lg:px-8 text-center">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                eCampus Blogs
              </h1>
            </div>

            {/* Blog hero slider */}
            <BlogHero blog={featuredBlog} blogs={blogsToShow} />

            {/* Blog list receives full data so filtering and load more can work */}
            <BlogCategories blogs={sortedAllBlogs} />
            <Footer/>
        </main>
    );
}