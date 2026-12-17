import type { Metadata } from "next";

export function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://monk-technologies.com"
  ).replace(/\/$/, "");
}

export const LOGO_PATH = "/brand/monk-logo.png";
export const OG_IMAGE_PATH = "/brand/og-default.png";
export const WEEKEND_OG_IMAGE_PATH = "/brand/og-weekend-bootcamp.png";

export const HOME_TITLE = "Live Weekend AI Bootcamp Online for the US & Canada";
export const HOME_DESCRIPTION =
  "Live weekend AI bootcamp online for working professionals in the US and Canada. Sat–Sun, 7–9 AM EST. Contact for pricing.";

export const WEEKEND_TITLE =
  "Weekend AI Bootcamp Online: Live Sat-Sun Cohorts (US & Canada)";
export const WEEKEND_DESCRIPTION =
  "Live weekend AI bootcamp for working professionals in the US and Canada. Sat–Sun, 7–9 AM EST. Agent engineering and MLOps. Contact for pricing.";

export const OG_IMAGE = {
  url: OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  alt: "Monk Technologies — live weekend AI bootcamp online for the US and Canada"
} as const;

export const WEEKEND_OG_IMAGE = {
  url: WEEKEND_OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  alt: "Weekend AI Bootcamp Online: live Saturday and Sunday cohorts for the US and Canada"
} as const;

/** Stable lastmod for pages with no content date. Does not change on each build. */
export const STATIC_LAST_MODIFIED = "2026-12-15";

type CourseSeo = {
  title?: string;
  description: string;
  /** Live Saturday/Sunday cohort. Python fundamentals is online prep, not this schedule. */
  weekend: boolean;
};

export const COURSE_PAGE_SEO: Record<string, CourseSeo> = {
  "ai-agent-engineering": {
    title: "AI Agent Engineering Course: 6-Week Live Online Cohort",
    description:
      "6-week live online AI Agent Engineering course. Weekend cohort with LangGraph and Google ADK and two deployed URLs. Contact for pricing.",
    weekend: true
  },
  "mlops-genai": {
    title: "MLOps & GenAI Bootcamp: Live Weekend Cohort",
    description:
      "Live weekend MLOps and GenAI bootcamp. Two-month cohort, Saturday and Sunday, 7–9 AM EST, for the US and Canada. Contact for pricing.",
    weekend: true
  },
  "mlops-fundamentals": {
    description:
      "MLOps Fundamentals online: experiment tracking, Docker, and model deployment. Part of the live weekend program. Contact for pricing.",
    weekend: true
  },
  "generative-ai-prompt-engineering": {
    description:
      "Generative AI and prompt engineering online: RAG, LangChain, and agents. Part of the weekend program. Contact for pricing.",
    weekend: true
  },
  "python-fundamentals": {
    description:
      "Optional online Python course for beginners preparing for MLOps and GenAI training. Contact for pricing.",
    weekend: false
  }
};

export const COURSES_HUB_DESCRIPTION =
  "Browse live weekend AI courses for the US and Canada: agent engineering, MLOps, GenAI, and Python. Contact for pricing.";

export function logoUrl() {
  return `${getSiteUrl()}${LOGO_PATH}`;
}

export function clampMetaDescription(text: string, max = 155) {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (cleaned.length <= max) return cleaned;
  const sliced = cleaned.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(
    /[.,;:\s—-]+$/u,
    ""
  );
  return `${cut}…`;
}

export function pageSocial(
  title: string,
  description: string,
  url: string,
  image: { url: string; width: number; height: number; alt: string } = OG_IMAGE
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: "Monk Technologies",
      locale: "en_US",
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
      site: "@MonkTechnologies"
    }
  };
}

export function coursePageCopy(
  slug: string,
  meta: { title: string; highlights?: string[]; duration?: string }
) {
  const seo = COURSE_PAGE_SEO[slug];
  const title = seo?.title ?? meta.title;
  const generated = meta.highlights?.length
    ? `${meta.title}: ${meta.highlights.slice(0, 2).join(", ")}. ${meta.duration ? `Duration: ${meta.duration}. ` : ""}Online with Monk Technologies. Contact for pricing.`
    : `Learn ${meta.title} online with Monk Technologies. Contact for pricing.`;
  return {
    title,
    absolute: Boolean(seo?.title),
    description: clampMetaDescription(seo?.description ?? generated),
    weekend: Boolean(seo?.weekend)
  };
}
