import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  ClipboardCheck,
  DraftingCompass,
  Factory,
  Hammer,
  HardHat,
  Home,
  ShieldCheck,
  Sun,
  Wrench,
} from "lucide-react";

import { company } from "./site-data";
import { CxSection } from "@/components/ui/cx";
import ProjectStatusBadge from "@/components/projects/project-status-badge";
import { FestiveGreeting } from "@/components/festive/festive";
import HeroSlider, { type HeroSlide } from "@/components/home/hero-slider";
import { isFestive } from "@/lib/festive";
import { selectSliderPictures } from "@/lib/content/site-pictures";
import { createSeoMetadata } from "@/lib/seo";
import { ENERGY_SERVICE_PATH } from "@/lib/energy-service";
import {
  loadPublishedProjects,
  loadPublishedSitePictures,
  loadPublishedServices,
  loadWebsiteContent,
} from "@/lib/content/website-cms";

export const metadata = createSeoMetadata({
  title: "Construction Company in Abuja, Nigeria",
  description:
    "Abuja construction company for building construction, renovation, civil engineering, steel fabrication, project management and cost planning across Nigeria.",
  path: "/",
  keywords: [
    "construction company Abuja",
    "building contractor Abuja",
    "construction company Nigeria",
    "civil engineering Abuja",
    "project management Abuja",
    "quantity surveying Nigeria",
  ],
});

const textValue = (value: unknown, fallback: string) => {
  if (typeof value === "string") return value || fallback;
  if (value && typeof value === "object" && "text" in value) {
    const text = String((value as { text?: unknown }).text ?? "").trim();
    return text || fallback;
  }
  return fallback;
};

const processSteps = [
  {
    number: "01",
    title: "Plan",
    text: "We agree the brief, scope, site conditions, priorities and budget before work starts.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Coordinate",
    text: "Drawings, procurement, programme and site activities are brought together around the agreed scope.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Build",
    text: "Work is supervised on site with attention to quality, safety, cost and practical construction decisions.",
    icon: Hammer,
  },
  {
    number: "04",
    title: "Complete",
    text: "We inspect the work, close outstanding items and prepare the project for handover.",
    icon: BadgeCheck,
  },
];

const strengths = [
  {
    title: "Planning & coordination",
    text: "The work, people, information and procurement are organised before they become site problems.",
    icon: ClipboardCheck,
  },
  {
    title: "Cost awareness",
    text: "We consider the cost effect of scope, materials and construction decisions throughout delivery.",
    icon: Building2,
  },
  {
    title: "Quality supervision",
    text: "Materials and workmanship are checked at the stages that matter most.",
    icon: ShieldCheck,
  },
  {
    title: "Practical solutions",
    text: "Decisions are made with buildability, durability, use and maintenance in mind.",
    icon: Wrench,
  },
];

const serviceIconMap = {
  building: Building2,
  hardhat: HardHat,
  hammer: Hammer,
  clipboard: ClipboardCheck,
  factory: Factory,
  wrench: Wrench,
  drafting: DraftingCompass,
  home: Home,
};

export default async function HomePage() {
  const [projects, content, managedServices, sitePictures] = await Promise.all([
    loadPublishedProjects(),
    loadWebsiteContent("company"),
    loadPublishedServices(),
    loadPublishedSitePictures(),
  ]);

  const byKey = new Map(content.map((record) => [record.contentKey, record.value]));
  const overview = textValue(byKey.get("company.overview"), company.overview);
  const directProjects = projects.filter(
    (project) => project.publicCategory === "Charismak Project" && project.showOnProjectsPage !== false,
  );
  const featuredProjects = [
    ...directProjects.filter((project) => project.featured),
    ...directProjects.filter((project) => !project.featured),
  ].slice(0, 4);
  const heroProject = featuredProjects[0] || directProjects[0] || projects[0];
  const heroImage = heroProject?.heroImages?.[0] || heroProject?.cover || "/Images/Projects/coco/hero.jpg";
  const formatUpdateDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric" }).format(date);
  };
  // Slider: admin-published Site Pictures linked to public Charismak company projects.
  const companySlugs = new Set(directProjects.map((project) => project.slug));
  const projectBySlug = new Map(directProjects.map((project) => [project.slug, project]));
  const sliderPictures = selectSliderPictures(sitePictures, companySlugs);
  // Header slider: only each public project's cover and hero pictures (Charismak projects first).
  // The first slide is rendered on the server, so a picture shows as soon as the page arrives.
  const publicProjects = projects.filter((project) => project.showOnProjectsPage !== false);
  const headerProjects = [
    ...featuredProjects,
    ...directProjects.filter((project) => !featuredProjects.includes(project)),
    ...publicProjects.filter((project) => !directProjects.includes(project)),
  ];
  const seenHeader = new Set<string>();
  const headerSlides: HeroSlide[] = headerProjects.flatMap((project) =>
    [project.cover, ...(project.heroImages || [])]
      .filter((image): image is string => Boolean(image) && !seenHeader.has(image as string) && Boolean(seenHeader.add(image as string)))
      .map((image, i) => ({
        id: `header-${project.slug}-${i}`,
        image,
        alt: `${project.title}, ${project.location}`,
        projectTitle: project.title,
        location: project.location,
        title: project.publicCategory === "MD Professional Experience" ? "MD professional experience" : "Charismak project",
        href: `/projects/${project.slug}`,
      })),
  );
  if (!headerSlides.length) headerSlides.push({ id: "header-fallback", image: heroImage, alt: "Charismak construction project", projectTitle: "Charismak Project", location: "Abuja", title: "Charismak project", href: "/projects" });
  const siteSlides: HeroSlide[] = sliderPictures.map((picture) => {
    const project = projectBySlug.get(picture.projectSlug);
    return {
      id: picture.id,
      image: picture.imageUrl,
      video: picture.mediaType === "video" ? picture.videoUrl : undefined,
      alt: picture.altText || `${picture.title} — ${project?.title ?? picture.projectTitle}`,
      projectTitle: project?.title ?? picture.projectTitle,
      location: picture.projectLocation || project?.location || "",
      title: picture.title,
      date: formatUpdateDate(picture.updateDate),
      href: `/projects/${picture.projectSlug}`,
    };
  });
  // Side slider: site photos and videos, then each Charismak project's gallery pictures.
  const gallerySlides: HeroSlide[] = directProjects.flatMap((project) =>
    (project.images || [])
      .filter((image) => image && image !== project.cover && !(project.heroImages || []).includes(image))
      .map((image, i) => ({
        id: `gallery-${project.slug}-${i}`,
        image,
        alt: project.title,
        projectTitle: project.title,
        location: project.location,
        title: "Project gallery",
        href: `/projects/${project.slug}`,
      })),
  );
  const sideSlides: HeroSlide[] = [...siteSlides, ...gallerySlides].slice(0, 24);

  return (
    <main className="cx-page cx-flip overflow-hidden pt-20">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-[var(--cx-void)] text-white">
        {/* Header: one large still project picture, a different one on each visit; no overlay. */}
        <HeroSlider slides={headerSlides} className="h-[38vh] min-h-[240px] max-h-[520px] md:h-[46vh]" randomStart={false} alwaysCover ariaLabel="Charismak project pictures" />
        <FestiveGreeting initial={isFestive()} />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between px-5 pb-10 pt-12 md:px-8 md:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div className="max-w-4xl">
              <h1 className="cx-title text-5xl sm:text-7xl xl:text-[5.5rem]">
                Priced right.
                <span className="block text-[var(--cx-gold)]">Built to last.</span>
              </h1>
              <p className="cx-lead mt-8 max-w-2xl text-base md:text-lg">
                Charismak Project Nigeria Limited is an Abuja-based construction company handling building construction, renovation, engineering, cost planning and project management from planning through completion.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/quote" className="cx-btn cx-btn-primary">Start Your Project <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/projects" className="cx-btn cx-btn-ghost">View Our Projects <ArrowRight className="h-4 w-4" /></Link>
              </div>
              {heroProject ? (
                <Link href={`/projects/${heroProject.slug}`} className="mt-10 inline-flex items-center gap-3 border-l border-[var(--cx-gold)] pl-4 text-sm text-white/80 hover:text-white">
                  <span>
                    Featured project: <strong className="text-white">{heroProject.title}</strong>, {heroProject.location}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : null}
            </div>

            {sideSlides.length ? (
              <div className="w-full min-w-0">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-white/85">
                    Site photos and project gallery
                  </p>
                  <Link href="/projects" className="text-xs text-white/70 hover:text-[var(--cx-gold-bright)]">All projects →</Link>
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/15">
                  <HeroSlider slides={sideSlides} randomStart={false} className="aspect-[4/3]" ariaLabel="Site photos and videos" />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ===== SELECTED PROJECTS ===== */}
      <CxSection>
        <div>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="cx-title text-4xl md:text-6xl">A selection of projects from our portfolio.</h2>
            </div>
            <Link href="/projects" className="cx-link">View Project Portfolio <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 ${featuredProjects.length === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4"}`}>
            {featuredProjects.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="cx-card group w-[80%] shrink-0 snap-start overflow-hidden hover:-translate-y-1 sm:w-auto">
                <div className="relative h-48 overflow-hidden bg-[var(--cx-panel)] sm:h-64">
                  <Image
                    src={project.cover || project.heroImages?.[0] || project.images[0] || heroImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--cx-void)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
                    {project.engagementTag}
                  </span>
                </div>
                <div className="p-6">
                  <p className="cx-mono text-xs uppercase tracking-[0.2em] text-[var(--cx-gold)]">{project.role}</p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-white">{project.title}</h3>
                  <p className="mt-2 text-xs text-white/75">{project.location}</p>
                  <div className="mt-4"><ProjectStatusBadge status={project.status} /></div>
                  <div className="cx-link mt-6 text-xs">View Project <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </CxSection>

      {/* ===== ABOUT ===== */}
      <CxSection alt>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <h2 className="cx-title max-w-xl text-4xl md:text-5xl">Construction experience with cost and project management built in.</h2>
            <p className="cx-lead mt-7 max-w-xl text-base">{overview}</p>
            <Link href="/about" className="cx-btn cx-btn-ghost mt-9">About Charismak <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10">
            {strengths.map(({ title, text, icon: Icon }) => (
              <article key={title} className="bg-[var(--cx-deep)] p-4 transition hover:bg-[var(--cx-panel)] sm:p-8">
                <Icon className="h-6 w-6 text-[#1F6FB2]" />
                <h3 className="mt-4 text-sm font-semibold text-white sm:mt-8 sm:text-base">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-white/75 sm:mt-3 sm:text-sm sm:leading-6">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </CxSection>

      {/* ===== SERVICES ===== */}
      <CxSection>
        <div>
          <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <h2 className="cx-title text-4xl md:text-6xl">Construction services from planning to handover.</h2>
            </div>
            <div>
              <p className="cx-lead text-base">Construction, renovation, engineering, project management and finishing services organised around the needs of each project.</p>
              <Link href="/services" className="cx-btn cx-btn-primary mt-7">Explore Our Services <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-4">
            {managedServices.slice(0, 8).map((service) => {
              const Icon = serviceIconMap[service.iconKey as keyof typeof serviceIconMap] || Building2;
              return (
                <article key={service.id} className="group relative bg-[var(--cx-void)] p-4 transition hover:bg-[var(--cx-panel)] sm:p-7">
                  <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[var(--cx-gold)] transition duration-500 group-hover:scale-x-100" />
                  <div className="flex items-center">
                    <Icon className="h-6 w-6 text-[#1F6FB2]" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white sm:mt-8 sm:text-base">{service.title}</h3>
                  <p className="mt-3 hidden text-sm leading-6 text-white/75 sm:block">{service.description}</p>
                </article>
              );
            })}
          </div>
          <Link href={ENERGY_SERVICE_PATH} className="group mt-5 flex flex-col gap-4 border border-white/10 bg-[var(--cx-deep)] p-5 transition hover:bg-[var(--cx-panel)] sm:flex-row sm:items-center sm:p-7">
            <Sun className="h-7 w-7 shrink-0 text-[var(--cx-gold)]" />
            <span className="flex-1">
              <strong className="block text-base font-semibold text-white sm:text-lg">Solar power and energy-efficient homes</strong>
              <span className="mt-1 block text-sm leading-6 text-white/75">Cooler homes that need less electricity, with solar sized to match.</span>
            </span>
            <span className="cx-link">See How It Works <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </CxSection>

      {/* ===== PROCESS ===== */}
      <CxSection alt>
        <div>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
            <div>
              <h2 className="cx-title text-4xl md:text-6xl">From the first brief to final handover.</h2>
            </div>
            <p className="cx-lead text-base">
              Every project is different, but the basics stay the same: understand the work, coordinate it properly, supervise construction and close it out well.
            </p>
          </div>
          <div className="relative mt-16 grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
            <div className="cx-hairline absolute left-0 right-0 top-[22px] hidden xl:block" />
            {processSteps.map(({ number, title, text, icon: Icon }) => (
              <article key={title} className="relative">
                <div className="flex items-center gap-4">
                  <span className="cx-mono grid h-11 w-11 place-items-center border border-[var(--cx-gold)]/50 bg-[var(--cx-deep)] text-sm text-[var(--cx-gold)]">{number}</span>
                  <Icon className="h-5 w-5 text-white/40" />
                </div>
                <h3 className="mt-7 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/75">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </CxSection>

      {/* ===== PLAN BEFORE YOU BUILD ===== */}
      <CxSection>
        <div className="grid overflow-hidden border border-white/10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[360px] bg-[var(--cx-panel)]">
            <Image
              src={featuredProjects[1]?.heroImages?.[0] || featuredProjects[1]?.cover || heroImage}
              alt="Charismak construction and digital tools"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center bg-[var(--cx-deep)] p-8 md:p-14">
            <h2 className="cx-title text-3xl md:text-5xl">Check your budget and current prices before you start.</h2>
            <p className="cx-lead mt-6 text-base">
              Use the estimator for an early cost range, then check the price catalogue for current material and supplier references.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/estimator" className="cx-btn cx-btn-primary"><Calculator className="h-4 w-4" /> Estimator</Link>
              <Link href="/prices" className="cx-btn cx-btn-ghost">Market Prices <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </CxSection>

      {/* ===== SOFTWARE (kept as a quiet link so the apps stay reachable) ===== */}
      <section className="bg-[var(--cx-void)] px-5 pb-16 md:px-8">
        <p className="mx-auto max-w-7xl text-sm leading-7 text-white/70">
          We also build software for contractors and traders:{" "}
          <a href="/charismak-one/charismak-one-flyer.pdf" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4 hover:text-[var(--cx-gold-bright)]">Charismak One</a>{" "}
          for running construction projects, and{" "}
          <a href="https://ceo.charismakproject.com" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4 hover:text-[var(--cx-gold-bright)]">CEO Shop Manager</a>{" "}
          for shops.
        </p>
      </section>

    </main>
  );
}
