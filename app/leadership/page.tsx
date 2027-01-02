import Image from "next/image";

import { loadPublishedPeople } from "@/lib/content/website-cms";
import type { Person } from "../site-data";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Leadership & Project Team",
  description:
    "Meet the leadership and project team behind Charismak Project Nigeria Limited, a construction and project management company based in Abuja, Nigeria.",
  path: "/leadership",
});

export const revalidate = 300;

export default async function LeadershipPage() {
  const people = await loadPublishedPeople();
  const core = people.filter((person) => person.group === "Active Team");
  const supporting = people.filter((person) => person.group === "Supporting Team");

  return (
    <main className="st pt-20">
      <section className="st-top grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1>The people on our jobs</h1>
          <p className="st-p">A small team runs the company and the sites every day. Engineers, an architect and other managers join when a job needs them.</p>
        </div>
        <figure>
          <div className="st-pic aspect-[3/2]"><Image src="https://mxjtxcajzopjahzqwwvf.supabase.co/storage/v1/object/public/content-media/projects/2-bedroom-residential-apartment/gallery-1796461993912-d6edn.jpg" alt="Two people looking over a house under construction" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
          <figcaption>Checking the plastering at Mpape, Abuja</figcaption>
        </figure>
      </section>
      <Team title="Every day" people={core} />
      <Team title="When the job needs them" people={supporting} tint />
    </main>
  );
}

function Team({ title, people, tint = false }: { title: string; people: Person[]; tint?: boolean }) {
  if (!people.length) return null;
  return (
    <section className={`st-band ${tint ? "st-tint" : "!pt-4"}`}>
      <h2>{title}</h2>
      <ul className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <li key={person.name}>
            {person.image ? <div className="st-pic mb-4 h-72 w-60"><Image src={person.image} alt={person.name} fill sizes="240px" className="object-cover object-top" /></div> : null}
            <h3>{person.name}</h3>
            <p className="mt-1 font-semibold text-[var(--cx-muted)]">{person.role}</p>
            <p className="mt-2 max-w-[44ch] leading-relaxed text-[var(--cx-muted)]">{person.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
