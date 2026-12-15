import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StructuredData } from "@/components/structured-data";
import { getAllCourses } from "@/content/courses";
import type { Metadata } from "next";
import {
  COURSES_HUB_DESCRIPTION,
  getSiteUrl,
  pageSocial
} from "@/lib/seo";

const siteUrl = getSiteUrl();
const coursesTitle = "AI and MLOps Courses";

export const metadata: Metadata = {
  title: coursesTitle,
  description: COURSES_HUB_DESCRIPTION,
  alternates: {
    canonical: `${siteUrl}/courses`
  },
  ...pageSocial(
    `${coursesTitle} — Monk Technologies`,
    COURSES_HUB_DESCRIPTION,
    `${siteUrl}/courses`
  )
};

export default async function CoursesPage() {
  const courses = await getAllCourses();

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item: `${siteUrl}/courses`
      }
    ]
  };

  return (
    <>
      <StructuredData data={breadcrumbData} />
      <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-mutedForeground">
          Courses
        </p>
        <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Pick the path that gets you shipping.
        </h1>
        <p className="max-w-2xl text-balance text-mutedForeground">
          Cohort-based, project-driven programs in MLOps and GenAI—built for
          people who want career-ready skill, not theater.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 shadow-glow">
        <p className="text-xs font-semibold uppercase tracking-wide text-electric">
          Weekend cohort
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">
          Weekend AI bootcamp online
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mutedForeground">
          Live Saturday and Sunday classes, 7:00–9:00 AM EST, for working
          professionals in the US and Canada. Two tracks: a 6-week AI Agent
          Engineering cohort and a 2-month MLOps & GenAI program. Contact for
          pricing.
        </p>
        <div className="mt-4">
          <Button asChild href="/weekend-ai-bootcamp">
            See the weekend AI bootcamp
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => (
          <Link
            key={c.slug}
            href={`/courses/${c.slug}`}
            className="group rounded-2xl border border-border bg-card/40 p-6 shadow-glow transition hover:-translate-y-0.5 hover:bg-card/60"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold tracking-tight">{c.title}</p>
                <p className="mt-1 text-sm text-mutedForeground">
                  {c.highlights?.slice(0, 2).join(" • ") ??
                    "A modern curriculum that teaches what real teams use."}
                </p>
              </div>
              {c.level ? (
                <Badge className="bg-background/20">{c.level}</Badge>
              ) : null}
            </div>
            <div className="mt-5 text-sm font-semibold">View details →</div>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card/40 p-6">
        <p className="text-sm text-mutedForeground">
          Want help choosing? Tell us your goals and we’ll recommend the right
          course.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            asChild
            href="https://chat.whatsapp.com/CTM8XI8RLNu5BJToghFut5?mode=gi_t"
            target="_blank"
            rel="noreferrer"
          >
            Join the Community →
          </Button>
          <Button asChild variant="secondary" href="/community">
            Scan the QR
          </Button>
        </div>
      </div>
    </div>
    </>
  );
}

