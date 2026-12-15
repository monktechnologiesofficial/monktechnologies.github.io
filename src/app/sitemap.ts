import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/content/blog";
import { getCourseSlugs } from "@/content/courses";
import { STATIC_LAST_MODIFIED, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();

  const staticRoutes = [
    "",
    "/weekend-ai-bootcamp",
    "/courses",
    "/about",
    "/contact",
    "/community",
    "/resources",
    "/blog"
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: STATIC_LAST_MODIFIED
  }));

  const slugs = await getCourseSlugs();
  const courseRoutes = slugs.map((slug) => ({
    url: `${base}/courses/${slug}`,
    lastModified: STATIC_LAST_MODIFIED
  }));

  const posts = await getAllBlogPosts();
  const blogRoutes = posts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: /^\d{4}-\d{2}-\d{2}/.test(post.date)
      ? post.date.slice(0, 10)
      : STATIC_LAST_MODIFIED
  }));

  return [...staticRoutes, ...courseRoutes, ...blogRoutes];
}
