import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import ProjectMediaGallery from "../../components/ProjectMediaGallery";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbJsonLd, createSeoMetadata } from "@/lib/seo";
import { loadPublishedProject, loadPublishedProjects } from "@/lib/content/website-cms";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await loadPublishedProject(slug);
  if (!project) return { title: "Project Not Found", robots: { index: false } };
  const image = project.heroImages[0] || project.cover || project.images[0] || null;
  return createSeoMetadata({
    title: project.title + " – " + project.location,
    description: project.summary,
    path: "/projects/" + project.slug,
    image,
    imageAlt: project.title + " construction project",
    keywords: [
      project.title,
      "construction project " + project.location,
      project.role + " Nigeria",
    ],
  });
}

export default async function ProjectDetailsPage({ params }: Props) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    loadPublishedProject(slug),
    loadPublishedProjects(),
  ]);
  if (!project) notFound();

  const own = project.publicCategory === "Charismak Project";
  const related = allProjects
    .filter((item) => item.slug !== project.slug && item.publicCategory === project.publicCategory && item.showOnProjectsPage !== false)
    .slice(0, 3);
  const heroImage = project.heroImages[0] || project.cover || project.images[0];
  const facts = [
    ["Location", project.location],
    ["Status", project.status],
    ["Role", project.role],
    [own ? "Contract" : "Company", own ? project.engagementTag : project.organisation],
  ].filter(([, value]) => value);

  return (
    <main className="st pt-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: "/projects/" + project.slug },
        ])}
      />
      <section className="st-top">
        <p><Link href="/projects" className="st-a">All projects</Link></p>
        <h1 className="mt-5">{project.title}</h1>
        {project.heroTitle ? <p className="st-p">{project.heroTitle}</p> : null}
      </section>
      {heroImage ? <div className="st-pic h-[46vh] min-h-[260px] md:h-[62vh]"><Image src={heroImage} alt={project.title} fill priority sizes="100vw" className="object-cover" /></div> : null}

      <section className="st-band grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <p className="max-w-[58ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">{project.summary}</p>
          {own ? null : <p className="st-p">This was not a Charismak contract. It is part of our managing director’s own work history.</p>}
          {project.services.length > 1 ? <p className="st-p"><strong className="font-semibold text-[var(--cx-text)]">Work covered:</strong> {project.services.map((service, i) => (i ? service.toLowerCase().replace(/\b(mep|boq|hvac|qs)\b/g, (word) => word.toUpperCase()) : service.charAt(0) + service.slice(1).toLowerCase())).join(", ")}.</p> : null}
        </div>
        <dl className="grid content-start gap-5">
          {facts.map(([label, value]) => <div key={label}><dt className="st-note">{label}</dt><dd className="mt-1 text-lg font-semibold">{value}</dd></div>)}
        </dl>
      </section>

      {project.images.length || project.videos.length ? (
        <section className="st-band st-tint"><ProjectMediaGallery title={project.title} images={project.images} videos={project.videos} /></section>
      ) : null}

      {related.length ? (
        <section className="st-band">
          <h2>{own ? "Other Charismak jobs" : "More of his earlier work"}</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/projects/${item.slug}`} className="st-job">
                <div className="st-pic h-60">{item.cover ? <Image src={item.cover} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /> : null}</div>
                <h3>{item.title}</h3>
                <p className="st-note mt-1">{own ? item.location : item.organisation}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
