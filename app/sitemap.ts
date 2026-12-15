import { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

async function getBlogs() {
  const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${apiUrl}/blogs`, {
      cache: "no-store",
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Error fetching blogs for sitemap:", err);
  }
  return [];
}

async function getUniversities() {
  const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${apiUrl}/universities`, {
      cache: "no-store",
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Error fetching universities for sitemap:", err);
  }
  return [];
}

async function getRootCourses() {
  const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${apiUrl}/root-courses`, {
      cache: "no-store",
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Error fetching root courses for sitemap:", err);
  }
  return [];
}

async function getLandingPages() {
  const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${apiUrl}/landing-pages`, {
      cache: "no-store",
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Error fetching landing pages for sitemap:", err);
  }
  return [];
}

async function getJobRoles() {
  const apiUrl = process.env.NEXT_PUBLIC_ECAMPUS_FRONTEND_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${apiUrl}/job-roles`, {
      cache: "no-store",
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error("Error fetching job roles for sitemap:", err);
  }
  return [];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ecampusapp.com";

  // 1. Standard Static Routes
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/apply`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/jobs`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/partners`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/compare`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/contact-us`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/discover`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/search`, lastModified: new Date(), changeFrequency: "daily", priority: 0.6 },
    { url: `${baseUrl}/study`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/universities`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/will-ai-takes-my-jobs`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];

  // 2. Dynamic Blog Routes
  const dbBlogs = await getBlogs();
  const blogRoutes: MetadataRoute.Sitemap = dbBlogs
    .filter((blog: any) => {
      if (blog.status === "inactive") return false;
      if (blog.seoSettings && blog.seoSettings.sitemap === false) return false;
      return true;
    })
    .map((blog: any) => {
      const slug = (blog.url || "").replace(/^\/+|\/+$/g, "");
      return {
        url: `${baseUrl}/blog/${slug}`,
        lastModified: blog.updatedAt ? new Date(blog.updatedAt) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      };
    });

  // 3. Dynamic University Detail Routes
  const dbUniversities = await getUniversities();
  const universityRoutes: MetadataRoute.Sitemap = dbUniversities
    .filter((uni: any) => {
      if (uni.status === "inactive") return false;
      if (uni.seoSettings && uni.seoSettings.sitemap === false) return false;
      return true;
    })
    .map((uni: any) => {
      let slug = "";
      if (uni.slug) {
        slug = uni.slug.split("/").pop() || "";
      } else if (uni.seoSettings?.rewriteUrl) {
        slug = uni.seoSettings.rewriteUrl.split("/").pop() || "";
      }
      if (!slug) {
        slug = (uni.name || "")
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_-]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }
      return {
        url: `${baseUrl}/universities/${slug}`,
        lastModified: uni.updatedAt ? new Date(uni.updatedAt) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    })
    .filter((route: any) => route.url && !route.url.endsWith("/universities/"));

  // 3b. University LMS Portal Routes (/lms/[slug]) — only LMS-enabled universities
  const lmsRoutes: MetadataRoute.Sitemap = dbUniversities
    .filter((uni: any) => {
      if (uni.status === "inactive") return false;
      if (!(uni.enableLms === true || uni.enableLms === "true" || uni.enableLms === 1)) return false;
      return Boolean(uni.slug);
    })
    .map((uni: any) => ({
      url: `${baseUrl}/lms/${(uni.slug.split("/").pop() || "").toLowerCase()}`,
      lastModified: uni.updatedAt ? new Date(uni.updatedAt) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }))
    .filter((route: any) => !route.url.endsWith("/lms/"));

  // 4. Dynamic Root Courses & Sub-Header Page Routes
  const dbCourses = await getRootCourses();
  const courseRoutes: MetadataRoute.Sitemap = [];

  for (const course of dbCourses) {
    if (course.status === "inactive") continue;
    if (course.seoSettings && course.seoSettings.sitemap === false) continue;

    const courseSlug = (course.slug || "").replace(/^\/+|\/+$/g, "");
    if (courseSlug) {
      // Main root course URL
      courseRoutes.push({
        url: `${baseUrl}/${courseSlug}`,
        lastModified: course.updatedAt ? new Date(course.updatedAt) : new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      });

      // Sub-header page URLs (only relative URLs, skipping anchors #)
      if (Array.isArray(course.subHeaders)) {
        for (const sh of course.subHeaders) {
          if (sh.urlType === "relative" && sh.url) {
            if (sh.seoSettings && sh.seoSettings.sitemap === false) continue;
            const subSlug = (sh.url || "").replace(/^\/+|\/+$/g, "");
            if (subSlug) {
              courseRoutes.push({
                url: `${baseUrl}/${courseSlug}/${subSlug}`,
                lastModified: course.updatedAt ? new Date(course.updatedAt) : new Date(),
                changeFrequency: "weekly",
                priority: 0.8,
              });
            }
          }
        }
      }
    }
  }

  // 5. Dynamic Landing Page Routes
  const dbLandingPages = await getLandingPages();
  const landingPageRoutes: MetadataRoute.Sitemap = dbLandingPages
    .filter((lp: any) => {
      if (lp.status === "inactive") return false;
      if (lp.seoSettings && lp.seoSettings.sitemap === false) return false;
      return true;
    })
    .map((lp: any) => {
      const slug = (lp.slug || "").replace(/^\/+|\/+$/g, "");
      return {
        url: `${baseUrl}/lp/${slug}`,
        lastModified: lp.updatedAt ? new Date(lp.updatedAt) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.9,
      };
    });

  // 6. Dynamic Job Role Routes
  const dbJobRoles = await getJobRoles();
  const jobRoleRoutes: MetadataRoute.Sitemap = dbJobRoles
    .filter((role: any) => role.status === "active" && !role.seo?.noIndex)
    .map((role: any) => {
      const slug = (role.slug || "").replace(/^\/+|\/+$/g, "");
      return {
        url: `${baseUrl}/jobs/${slug}`,
        lastModified: role.updatedAt ? new Date(role.updatedAt) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    });

  return [...staticRoutes, ...blogRoutes, ...universityRoutes, ...lmsRoutes, ...courseRoutes, ...landingPageRoutes, ...jobRoleRoutes];
}
