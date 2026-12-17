import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/section";
import { StructuredData } from "@/components/structured-data";
import { CommunityPhoto } from "@/components/community-photo";
import { photos } from "@/content/photos";
import { WHATSAPP_URL } from "@/lib/site";
import {
  WEEKEND_DESCRIPTION,
  WEEKEND_OG_IMAGE,
  WEEKEND_TITLE,
  getSiteUrl,
  logoUrl,
  pageSocial
} from "@/lib/seo";

const siteUrl = getSiteUrl();
const pageUrl = `${siteUrl}/weekend-ai-bootcamp`;

export const metadata: Metadata = {
  title: { absolute: WEEKEND_TITLE },
  description: WEEKEND_DESCRIPTION,
  alternates: { canonical: pageUrl },
  keywords: [
    "weekend ai bootcamp",
    "weekend AI bootcamp online",
    "live AI bootcamp for working professionals",
    "weekend AI course",
    "US",
    "Canada"
  ],
  ...pageSocial(WEEKEND_TITLE, WEEKEND_DESCRIPTION, pageUrl, WEEKEND_OG_IMAGE)
};

const timeZones = [
  {
    zone: "Eastern (EST)",
    local: "7:00–9:00 AM",
    examples: "New York, Toronto, Ottawa, Montreal, Maryland"
  },
  {
    zone: "Central (CST)",
    local: "6:00–8:00 AM",
    examples: "Chicago, Dallas, Houston, most of Texas"
  },
  {
    zone: "Mountain (MST)",
    local: "5:00–7:00 AM",
    examples: "Denver, Salt Lake City, Phoenix (year-round MST)"
  },
  {
    zone: "Pacific (PST)",
    local: "4:00–6:00 AM",
    examples: "Los Angeles, Seattle, Vancouver (when on Pacific time)"
  },
  {
    zone: "Atlantic (AST)",
    local: "8:00–10:00 AM",
    examples: "Halifax, Moncton, Charlottetown"
  }
];

const faqs = [
  {
    question: "What time are the live sessions, and which time zones do they fit?",
    answer:
      "Saturday and Sunday, 7:00–9:00 AM Eastern. The time-zone table on this page converts that window to Central, Mountain, Pacific, and Atlantic. Alberta and most of British Columbia keep a fixed clock, so confirm your local start time before you enroll. The bootcamp is taught in English for the United States and Canada."
  },
  {
    question: "Are the weekend sessions recorded?",
    answer:
      "Plan to attend live. This bootcamp is not a watch-later recording library. If you already know you will miss several weekends, contact us before you enroll."
  },
  {
    question: "Who is this weekend AI bootcamp for?",
    answer:
      "Working professionals in the US and Canada who can protect Saturday and Sunday mornings and keep a Monday-to-Friday job. The AI Agent Engineering track is for people who already write Python. The MLOps & GenAI track is for learners with no prior AI or ML experience. It is not a full-time immersive bootcamp and there is no campus to commute to."
  },
  {
    question: "What are the prerequisites?",
    answer:
      "AI Agent Engineering expects Python and some exposure to LLMs or a basic RAG app. MLOps & GenAI does not require prior AI or ML. If you are not comfortable in Python yet, start with the optional Python Fundamentals course. You need a computer, a reliable connection, and both weekend mornings free."
  },
  {
    question: "How do I choose between the two tracks?",
    answer:
      "Choose AI Agent Engineering if you can already write Python and you want two deployed agents in six weeks, using LangGraph and Google ADK. Choose MLOps & GenAI if you are earlier in the subject and want two months of weekend classes covering the MLOps lifecycle plus generative AI, RAG, and an introduction to agents. You can read both course pages before you decide. Contact us if you want a recommendation."
  },
  {
    question: "How much does the weekend AI bootcamp cost?",
    answer:
      "Contact for pricing. Tuition is not listed on this page. Message us on WhatsApp or the contact page, tell us which track you want, and we will send the current fee and how to pay. Do not rely on a price you saw somewhere else."
  },
  {
    question: "When does the next cohort start?",
    answer:
      "Contact us for upcoming dates. This page does not publish a start date. When you write, say which track you want and which time zone you will attend from, so we can confirm the next Saturday and Sunday cohort that matches."
  },
  {
    question: "How do I enroll, and what if I need the enrollment terms first?",
    answer:
      "Join the WhatsApp group or use the contact page. Tell us your background, the track, and your time zone. We confirm pricing, upcoming dates, and enrollment terms before you pay. Refund rules are not printed here — ask before you pay."
  }
];

function TextLink({
  href,
  children
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-semibold text-foreground underline decoration-electric/50 underline-offset-4 hover:text-electric"
    >
      {children}
    </Link>
  );
}

export default function WeekendAiBootcampPage() {
  const courseData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Weekend AI Bootcamp Online",
    description:
      "Live online weekend AI bootcamp for working professionals in the United States and Canada. Saturday and Sunday, 7:00–9:00 AM Eastern. Two tracks: a 6-week AI Agent Engineering cohort (LangGraph and Google ADK, two deployed portfolio URLs) and a 2-month MLOps and GenAI program. Contact for pricing. Contact us for upcoming dates.",
    url: pageUrl,
    image: `${siteUrl}/brand/og-weekend-bootcamp.png`,
    provider: {
      "@type": "EducationalOrganization",
      name: "Monk Technologies",
      url: siteUrl,
      logo: logoUrl()
    },
    inLanguage: "en",
    availableLanguage: "en",
    isAccessibleForFree: false,
    educationalLevel: "Beginner to advanced, depending on track",
    hasCourseInstance: {
      "@type": "CourseInstance",
      name: "Live weekend cohort",
      courseMode: "online",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      location: {
        "@type": "VirtualLocation",
        url: pageUrl
      },
      courseSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        byDay: ["https://schema.org/Saturday", "https://schema.org/Sunday"],
        startTime: "07:00",
        endTime: "09:00",
        scheduleTimezone: "America/New_York"
      },
      description:
        "Live online sessions every Saturday and Sunday, 7:00–9:00 AM Eastern Time, for learners in the United States and Canada. Contact us for upcoming dates."
    }
  };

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
        name: "Weekend AI Bootcamp",
        item: pageUrl
      }
    ]
  };

  const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <StructuredData data={[courseData, faqSchemaData, breadcrumbData]} />
      <div className="space-y-20">
        <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Live online</Badge>
              <Badge>Sat–Sun</Badge>
              <Badge>7:00–9:00 AM EST</Badge>
              <Badge>US & Canada</Badge>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-electric">
              Weekend AI bootcamp
            </p>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              Weekend AI Bootcamp Online for Working Professionals
            </h1>
            <p className="max-w-xl text-base font-medium text-foreground sm:text-lg">
              A live cohort on Saturday and Sunday, 7:00–9:00 AM EST. You keep
              the weekday job and ship a real AI project — an agent with a
              public URL, or a model and a GenAI app you can explain.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-mutedForeground sm:text-base">
              Two tracks.{" "}
              <TextLink href="/courses/ai-agent-engineering">
                AI Agent Engineering
              </TextLink>{" "}
              is six weeks with LangGraph and Google ADK.{" "}
              <TextLink href="/courses/mlops-genai">MLOps & GenAI</TextLink> is
              a two-month weekend program for people starting without an AI
              background. Contact for pricing. Contact us for upcoming dates.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
              >
                Save your seat
              </Button>
              <Button asChild size="lg" variant="secondary" href="/contact">
                Contact for pricing
              </Button>
            </div>
            <p className="text-sm text-mutedForeground">
              <Link href="/courses" className="font-semibold text-foreground hover:text-electric">
                All courses
              </Link>
              <span aria-hidden="true"> · </span>
              No tuition is printed on this page.
            </p>
          </div>
          <figure className="space-y-3">
            <CommunityPhoto
              src={photos.heroCohort.src}
              alt={photos.heroCohort.alt}
              priority
              className="aspect-[4/3] shadow-glow sm:aspect-[5/4]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <figcaption className="text-xs text-mutedForeground">
              Live cohort work. Online for the US and Canada — there is no
              campus to commute to.
            </figcaption>
          </figure>
        </section>

        <Section
          eyebrow="Who it is for"
          title="Built for a Monday-to-Friday job in the US or Canada"
          description="The bootcamp exists for people who cannot disappear into a weekday classroom. Four live hours each weekend, same clock every week."
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-4 text-sm leading-relaxed text-mutedForeground sm:text-base">
              <p>
                You are a fit if you work full time in the United States or
                Canada, you can be online at 7:00 AM Eastern on Saturday and
                Sunday, and you want a person on the call when the code fails.
                Engineers use the six-week agent track to leave with two
                deployed projects. People newer to the field use the two-month
                MLOps and GenAI track.
              </p>
              <p>
                You are not a fit if you need weekday evenings only, if you
                want a self-paced video course, or if you are looking for a
                full-time bootcamp that replaces your job. There is no US or
                Canadian campus. If 4:00 AM Pacific is not a time you will
                keep, say so before you enroll.
              </p>
              <p>
                Classes are live and instructor-led. Ask who is teaching the
                next group when you{" "}
                <TextLink href="/contact">contact us</TextLink>.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <caption className="sr-only">
                  Local time for a 7:00–9:00 AM EST weekend session
                </caption>
                <thead className="bg-card text-xs uppercase tracking-wide text-mutedForeground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Time zone
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Local time
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Examples
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {timeZones.map((row) => (
                    <tr key={row.zone} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                        {row.zone}
                      </th>
                      <td className="px-4 py-3 text-foreground">{row.local}</td>
                      <td className="px-4 py-3 text-mutedForeground">{row.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-mutedForeground">
            Offsets above are the standard steps from Eastern. Alberta and
            most of British Columbia keep a fixed clock. The{" "}
            <TextLink href="/blog/2026-12-03-weekend-ai-course-working-professionals">
              weekend AI course guide for working professionals
            </TextLink>{" "}
            converts those cases, including Calgary, Edmonton, and Vancouver.
            Sessions are published in Eastern Time.
          </p>
        </Section>

        <Section
          eyebrow="Two tracks"
          title="Pick the weekend track that matches the work you already do"
          description="Same Saturday and Sunday window. Different length, starting point, and artifact."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <article className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-glow">
              <p className="text-xs font-semibold uppercase tracking-wide text-electric">
                6 weeks · live cohort
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                AI Agent Engineering
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mutedForeground">
                For software, data, or ML engineers who write Python and are
                done with demos. Over six weekends you build two
                production-style agents in parallel: a research and workflow
                agent on LangChain and LangGraph, and a customer-support agent
                on Google ADK. Both get tools, memory, observability,
                evaluations, and a deployment.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-mutedForeground">
                <li>LangGraph for stateful, multi-step workflows</li>
                <li>Google ADK for a support agent with retrieval and handoff</li>
                <li>Two deployed portfolio URLs, plus the repos and READMEs</li>
                <li>Level: intermediate to advanced</li>
              </ul>
              <div className="mt-auto pt-5">
                <Button asChild href="/courses/ai-agent-engineering">
                  AI Agent Engineering course
                </Button>
              </div>
            </article>
            <article className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-glow">
              <p className="text-xs font-semibold uppercase tracking-wide text-electric">
                2 months · weekend program
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                MLOps & GenAI
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mutedForeground">
                For learners with no prior AI or ML experience. Two months of
                Saturday and Sunday classes, 7:00–9:00 AM EST, four live hours
                a week. MLOps first, then generative AI. An open-book test
                closes each half, and a certificate of completion follows when
                you pass.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-mutedForeground">
                <li>No prior AI/ML required</li>
                <li>MLflow, Docker, BentoML, and a deployment path</li>
                <li>Prompting, vector search, RAG, and LangChain</li>
                <li>Optional Python Fundamentals if you need the language first</li>
              </ul>
              <div className="mt-auto pt-5">
                <Button asChild href="/courses/mlops-genai" variant="blue">
                  MLOps & GenAI bootcamp
                </Button>
              </div>
            </article>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-mutedForeground">
            Both tracks are listed with the rest of the catalogue on{" "}
            <TextLink href="/courses">the courses page</TextLink>. Generative
            AI & Prompt Engineering and MLOps Fundamentals are the two halves
            of the two-month program, not separate weekend products.
          </p>
        </Section>

        <Section
          eyebrow="Weekly structure"
          title="What you actually build, week by week"
          description="Live time is for instruction and getting unstuck. The project work is the point of the cohort, not a slide deck."
        >
          <div className="space-y-6 text-sm leading-relaxed text-mutedForeground sm:text-base">
            <p>
              Saturday introduces the pattern and starts the lab while the
              instructor is still on the call. Sunday is where that lab has to
              run. Between sessions you finish the exercise on your own time.
              The published live load for MLOps & GenAI is four hours each
              weekend. Budget more than the live block for the repos, and do
              not paste employer data into a public model API.
            </p>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card/40 p-6">
                <h3 className="text-lg font-semibold text-foreground">
                  AI Agent Engineering, six weeks
                </h3>
                <p className="mt-2">
                  Both agents start in week 1 and stay in the repo the whole
                  time. The course page publishes this build sequence:
                </p>
                <ol className="mt-3 list-decimal space-y-2 pl-5">
                  <li>
                    <span className="font-semibold text-foreground">Week 1 — Foundations.</span>{" "}
                    Agent loop, first tools, config, and logging in both
                    project repos.
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">Week 2 — Planning and RAG.</span>{" "}
                    ReAct planning and multi-tool orchestration on the
                    automation agent. Ingest, chunk, index, and retrieve on
                    the support agent.
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">Week 3 — Memory and evals.</span>{" "}
                    Short- and long-term memory, reflection, and an automated
                    eval pipeline with a quality dashboard.
                  </li>
                  <li>
                    <span className="font-semibold text-foreground">Week 4 — Multi-agent and production.</span>{" "}
                    Planner, executor, and reviewer roles, human-in-the-loop
                    gates, and the observability stack. Both projects are
                    deployed.
                  </li>
                </ol>
                <p className="mt-3">
                  The cohort is six weeks. The course page does not list
                  separate topics for weeks 5 and 6. You leave with two repos,
                  traces, evals, two live URLs, and a demo script for each
                  project. Stack: Python, LangChain, LangGraph, Google ADK, a
                  model API, LangSmith or Langfuse, and FastAPI.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card/40 p-6">
                <h3 className="text-lg font-semibold text-foreground">
                  MLOps & GenAI, two months
                </h3>
                <p className="mt-2">
                  This track is two courses back to back, taught on the same
                  Saturday and Sunday mornings. It is organized as modules,
                  not as a six-week sprint.
                </p>
                <p className="mt-3">
                  <span className="font-semibold text-foreground">MLOps half.</span>{" "}
                  Data validation and features in Pandas, NumPy, and
                  scikit-learn. Experiment tracking with MLflow. Packaging
                  with Docker and serving with BentoML. CI/CD with GitHub
                  Actions. Monitoring for drift with Prometheus, Grafana, and
                  an ELK stack. The half ends with an end-to-end project and
                  an open-book test.
                </p>
                <p className="mt-3">
                  <span className="font-semibold text-foreground">GenAI half.</span>{" "}
                  Prompt patterns (zero-shot, few-shot, chain-of-thought), a
                  RAG pipeline with a vector database, LangChain wired to
                  tools, and a first look at agents. You build one generative
                  application, then sit the second open-book test. The
                  certificate of completion is tied to passing.
                </p>
                <p className="mt-3">
                  The full module list, including the optional Python prep, is
                  on the{" "}
                  <TextLink href="/courses/mlops-genai">
                    MLOps & GenAI course page
                  </TextLink>
                  .
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section
          eyebrow="Compare formats"
          title="Weekend bootcamp vs self-paced vs full-time"
          description="The right format is the one you will finish. Price is not on this page for any of the three."
        >
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <caption className="sr-only">
                Weekend live bootcamp compared with self-paced courses and full-time bootcamps
              </caption>
              <thead className="bg-card text-xs uppercase tracking-wide text-mutedForeground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Question
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Weekend live cohort
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Self-paced course
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Full-time bootcamp
                  </th>
                </tr>
              </thead>
              <tbody className="text-mutedForeground">
                <tr className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    When you learn
                  </th>
                  <td className="px-4 py-3">
                    Saturday and Sunday, 7:00–9:00 AM EST, for six weeks or two months
                  </td>
                  <td className="px-4 py-3">Whenever you open the laptop. Nothing on the calendar.</td>
                  <td className="px-4 py-3">Weekdays, often a full-time block for several months</td>
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    Who is on the call
                  </th>
                  <td className="px-4 py-3">An instructor and a cohort, live</td>
                  <td className="px-4 py-3">Nobody. You debug alone.</td>
                  <td className="px-4 py-3">Instructors and a cohort, during the workday</td>
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    Fit with a job
                  </th>
                  <td className="px-4 py-3">Designed so you keep the weekday job</td>
                  <td className="px-4 py-3">Easy to start, easy to abandon after week two</td>
                  <td className="px-4 py-3">Usually means pausing or leaving the job</td>
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    What you leave with
                  </th>
                  <td className="px-4 py-3">
                    A deployed agent pair, or an MLOps project plus a GenAI app, depending on the track
                  </td>
                  <td className="px-4 py-3">Whatever you finish. Many people finish the intro and stop.</td>
                  <td className="px-4 py-3">A career-change portfolio and a much larger time bill</td>
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    Where it runs
                  </th>
                  <td className="px-4 py-3">Online, US and Canada time zones, Eastern clock</td>
                  <td className="px-4 py-3">Anywhere</td>
                  <td className="px-4 py-3">Often a campus city, or online on weekday hours</td>
                </tr>
                <tr className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-semibold text-foreground">
                    Price
                  </th>
                  <td className="px-4 py-3">Contact for pricing</td>
                  <td className="px-4 py-3">Varies. Read the provider’s own page.</td>
                  <td className="px-4 py-3">Varies. Read the provider’s own page.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-mutedForeground sm:text-base">
            <p>
              A full-time bootcamp fits a career change that can take your
              weekdays. The weekend format is the one that keeps the job: a
              fixed Eastern morning and a project that has to run. Read the{" "}
              <TextLink href="/blog/2026-12-04-best-online-ai-courses-canada">
                comparison of online AI courses in Canada
              </TextLink>{" "}
              and the{" "}
              <TextLink href="/blog/2026-12-01-ai-bootcamp-cost-us-2026">
                US AI bootcamp cost guide
              </TextLink>{" "}
              if you are weighing other programmes. Those posts cite other
              providers’ published prices. Monk’s fee is not one of them —
              contact for pricing.
            </p>
          </div>
        </Section>

        <Section
          eyebrow="FAQ"
          title="Questions people ask before they block the calendar"
          description="Same answers in the page text and in the FAQ markup. If your question is a date or a price, the answer is to contact us."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-border bg-card/40 p-6"
              >
                <h3 className="font-semibold text-foreground">{faq.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mutedForeground">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <section className="overflow-hidden rounded-2xl bg-surfaceDark px-6 py-12 text-onDark sm:px-12 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                Next cohort
              </p>
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Contact us for upcoming dates
              </h2>
              <p className="max-w-2xl text-balance text-sm text-onDarkSoft sm:text-base">
                Tell us which track you want, the city you will join from, and
                whether Saturday and Sunday at 7:00 AM Eastern is a clock you
                can keep. We will reply with pricing and the next cohort.
                Nothing on this page is a start date, and nothing on this page
                is a price.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
              >
                Save your seat
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                href="/contact"
                className="text-onDark ring-1 ring-white/25 hover:bg-white/10"
              >
                Contact for pricing
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
