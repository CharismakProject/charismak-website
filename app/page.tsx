import Image from "next/image";
import Link from "next/link";

import { company } from "./site-data";
import { FestiveGreeting } from "@/components/festive/festive";
import HeroSlider, { type HeroSlide } from "@/components/home/hero-slider";
import { COMPANY_WHATSAPP_DIGITS } from "@/lib/company-phone";
import { isFestive } from "@/lib/festive";
import { jobLine, plainCaption } from "@/lib/content/plain-words";
import { headerPictures, isAiPicture, isOpeningPhoto, isPoorOpener, stagePictures } from "@/lib/content/real-pictures";
import { selectSliderPictures } from "@/lib/content/site-pictures";
import { createSeoMetadata } from "@/lib/seo";
import {
  loadPublishedProjects,
  loadPublishedSitePictures,
  loadPublishedServices,
  loadWebsiteContent,
} from "@/lib/content/website-cms";

export const metadata = createSeoMetadata({
  title: "Construction Company in Abuja, Nigeria",
  description:
    "Builders in Abuja, run by a quantity surveyor. New buildings, renovation, civil works, steel fabrication, finishing and project management.",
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

const jobSteps = [
  ["Tell us about it", "Send the location and whatever you have: drawings, a BOQ, or only the idea."],
  ["Agree the scope and budget", "We look at the brief and the site, and settle both with you before work starts."],
  ["Build", "We supervise the work and check materials and workmanship as it goes on."],
  ["Hand over", "We inspect the finished job, close what is outstanding and hand it to you."],
];

export default async function HomePage() {
  const [projects, content, services, sitePictures] = await Promise.all([
    loadPublishedProjects(),
    loadWebsiteContent(),
    loadPublishedServices(),
    loadPublishedSitePictures(),
  ]);

  const byKey = new Map(content.map((record) => [record.contentKey, record.value]));
  const overview = textValue(byKey.get("company.overview"), company.overview);
  const phone = textValue(byKey.get("company.phone"), company.phones[0]);
  const whatsapp = `https://wa.me/${phone.replace(/\D/g, "") || COMPANY_WHATSAPP_DIGITS}?text=${encodeURIComponent("Hello Charismak Project, I would like to discuss a construction project.")}`;

  const ownProjects = projects.filter((project) => project.publicCategory === "Charismak Project" && project.showOnProjectsPage !== false);
  const featured = [...ownProjects.filter((project) => project.featured), ...ownProjects.filter((project) => !project.featured)].slice(0, 4);
  // The job with photographs of each stage leads; the rest follow in their saved order.
  const lead = featured.find((project) => stagePictures(project.slug).length) ?? null;
  const others = featured.filter((project) => project !== lead);
  const projectBySlug = new Map(ownProjects.map((project) => [project.slug, project]));

  const formatDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "long", year: "numeric" }).format(date);
  };

  // Header: cover and header photographs of Charismak's own jobs. The first slide is rendered on
  // the server, so a picture shows as soon as the page arrives.
  const headerSlides: HeroSlide[] = featured.flatMap((project) =>
    headerPictures(project).map(({ src, caption }, i) => ({
      id: `header-${project.slug}-${i}`,
      image: src,
      alt: caption ? `${caption}, ${project.title}` : project.title,
      projectTitle: caption ? project.title : project.location,
      location: project.location,
      title: caption || project.title,
      href: `/projects/${project.slug}`,
    })),
  );
  if (!headerSlides.length) headerSlides.push({ id: "header-fallback", image: "/Images/Projects/coco/07.jpg", alt: "Glass and aluminium partitions", projectTitle: "Gwarimpa, Abuja", location: "Abuja", title: "COCO Gwarimpa", href: "/projects" });

  // Second slider: dated site photos and videos, then each job's gallery photographs.
  const chosen = selectSliderPictures(sitePictures, new Set(projectBySlug.keys()));
  if (!chosen[0]?.featured || isPoorOpener(chosen[0].imageUrl)) chosen.sort((a, b) => Number(isOpeningPhoto(b.imageUrl)) - Number(isOpeningPhoto(a.imageUrl)));
  const siteSlides: HeroSlide[] = chosen.map((picture) => {
    const projectTitle = projectBySlug.get(picture.projectSlug)?.title ?? picture.projectTitle;
    const caption = plainCaption(picture.title, picture.summary, projectTitle);
    return {
      id: picture.id,
      image: picture.imageUrl,
      video: picture.mediaType === "video" ? picture.videoUrl : undefined,
      alt: picture.altText || `${caption}, ${projectTitle}`,
      projectTitle,
      location: picture.projectLocation,
      title: caption,
      date: formatDate(picture.updateDate),
      href: `/projects/${picture.projectSlug}`,
    };
  });
  const gallerySlides: HeroSlide[] = ownProjects.flatMap((project) =>
    project.images
      .filter((image) => image && !isAiPicture(image))
      .map((image, i) => ({ id: `gallery-${project.slug}-${i}`, image, alt: `Site photo, ${project.title}`, projectTitle: project.location, location: project.location, title: project.title, href: `/projects/${project.slug}` })),
  );
  const sideSlides = [...siteSlides, ...gallerySlides].slice(0, 24);

  return (
    <main className="st cx-flip pt-20">
      <HeroSlider slides={headerSlides} className="h-[38vh] min-h-[240px] max-h-[520px] md:h-[46vh]" randomStart={false} alwaysCover ariaLabel="Photographs of Charismak jobs" />
      <FestiveGreeting initial={isFestive()} />

      <section className="st-top grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <h1>Builders in Abuja, run by a <span className="st-dim">quantity surveyor</span></h1>
          <p className="st-p">
            Charismak Project builds, renovates and finishes homes, showrooms and offices. Our managing director is a quantity surveyor, so the cost is worked out before work starts and checked as the job goes on.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/quote" className="cx-btn cx-btn-primary">Ask for a quote</Link>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="cx-btn cx-btn-ghost">WhatsApp {phone}</a>
          </div>
        </div>
        {sideSlides.length ? (
          <div className="min-w-0 border border-[var(--cx-line)]">
            <HeroSlider slides={sideSlides} randomStart={false} className="aspect-[4/3]" ariaLabel="Dated site photos and videos" />
          </div>
        ) : null}
      </section>

      {lead ? (
        <section className="st-band st-tint">
          <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
            <div>
              <h2><Link href={`/projects/${lead.slug}`} className="hover:underline">{lead.title}</Link></h2>
              <p className="st-note mt-3">{jobLine(lead)}</p>
            </div>
            <p className="st-p lg:mt-0">{lead.summary}</p>
          </div>
          <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4">
            {stagePictures(lead.slug).map(({ src, caption }) => (
              <li key={src}>
                <figure>
                  <div className="st-pic aspect-[4/3]"><Image src={src} alt={`${caption}, ${lead.title}`} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" /></div>
                  <figcaption>{caption}</figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {others.length ? (
        <section className="st-band">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2>{lead ? "Other jobs" : "Our jobs"}</h2>
            <Link href="/projects" className="st-a">See every project</Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
            {others.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="st-job">
                <div className="st-pic h-64 md:h-80 lg:h-[26rem]">{project.cover ? <Image src={project.cover} alt={project.title} fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" /> : null}</div>
                <h3>{project.title}</h3>
                <p className="st-note mt-1">{jobLine(project)}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="st-band st-tint">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <div>
            <h2>Work we take on</h2>
            <p className="st-p">{overview}</p>
            <p className="mt-6"><Link href="/services" className="st-a">More about our services</Link></p>
          </div>
          <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.id}>
                <dt className="text-xl font-semibold">{service.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-[var(--cx-muted)]">{service.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="st-band grid gap-12 lg:grid-cols-[1.9fr_1fr] lg:gap-16">
        <div>
          <h2>How a job runs</h2>
          <ol className="mt-8 grid list-decimal gap-x-12 gap-y-8 pl-6 sm:grid-cols-2">
            {jobSteps.map(([title, text]) => (
              <li key={title} className="pl-2 text-xl font-semibold">
                {title}
                <p className="mt-1.5 text-base font-normal leading-relaxed text-[var(--cx-muted)]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>Still working out the budget?</h2>
          <p className="st-p">The <Link href="/estimator" className="st-a">cost estimator</Link> gives you an early range without an account. You can also look up <Link href="/prices" className="st-a">material prices</Link> and see how our <Link href="/rates" className="st-a">construction rates</Link> are built up.</p>
          <p className="st-note mt-8">
            We also make software:{" "}
            <a href="/charismak-one/charismak-one-flyer.pdf" target="_blank" rel="noreferrer" className="st-a">Charismak One</a> for running construction projects and{" "}
            <a href="https://ceo.charismakproject.com" target="_blank" rel="noreferrer" className="st-a">CEO Shop Manager</a> for shops.
          </p>
        </div>
      </section>
    </main>
  );
}
