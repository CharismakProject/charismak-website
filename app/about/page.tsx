import Image from "next/image";
import Link from "next/link";

import { company } from "../site-data";
import { createSeoMetadata } from "@/lib/seo";
import { loadWebsiteContent } from "@/lib/content/website-cms";

export const metadata = createSeoMetadata({
  title: "About Us – Construction Company in Abuja",
  description:
    "Charismak Project Nigeria Limited (RC 1982890) is an Abuja construction company combining building, renovation, engineering, cost and project management.",
  path: "/about",
  keywords: ["Abuja construction company", "construction company Nigeria", "quantity surveying Abuja"],
});

export const revalidate = 300;

const textValue = (value: unknown, fallback: string) => {
  if (typeof value === "string") return value || fallback;
  if (value && typeof value === "object" && "text" in value) {
    const text = String((value as { text?: unknown }).text ?? "").trim();
    return text || fallback;
  }
  return fallback;
};

export default async function AboutPage() {
  const records = await loadWebsiteContent();
  const byKey = new Map(records.map((record) => [record.contentKey, record.value]));
  const about = textValue(byKey.get("company.about"), company.about);
  const vision = textValue(byKey.get("company.vision"), company.vision);
  const mission = textValue(byKey.get("company.mission"), company.mission);
  const address = textValue(byKey.get("company.address"), company.addresses[0]);

  return (
    <main className="st pt-20">
      <section className="st-top grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1>About Charismak Project</h1>
          <p className="st-p">{about}</p>
          <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <Link href={company.profilePdf} target="_blank" className="st-a">Company profile (PDF)</Link>
            <Link href="/leadership" className="st-a">Who works here</Link>
          </p>
        </div>
        <figure>
          <div className="st-pic aspect-[3/2]"><Image src="/Images/Projects/Jahi/01.jpg" alt="Bamboo scaffolding on a building in Jahi" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
          <figcaption>Residential development in Jahi, Abuja</figcaption>
        </figure>
      </section>

      <section className="st-band st-tint grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div>
          <h2>Why a quantity surveyor runs a building company</h2>
          <p className="st-p">
            Abiodun Christopher Akinola, MNIQS, is our managing director. He trained as a quantity surveyor and has worked on sites in Nigeria and Djibouti, measuring work, preparing bills and checking what contractors claimed.
          </p>
          <p className="st-p">
            Now he does the same from the builder’s side. The scope is agreed and priced before we start, and materials and workmanship are checked during the work as well as at handover.
          </p>
          <p className="mt-6"><Link href="/projects" className="st-a">See our jobs, and the ones he worked on before Charismak</Link></p>
        </div>
        <dl className="grid content-start gap-6">
          <div><dt className="st-note">Registered name</dt><dd className="mt-1 text-lg font-semibold">{company.name}</dd></div>
          <div><dt className="st-note">CAC registration</dt><dd className="mt-1 text-lg font-semibold">{company.rcNumber.replace("RC No: ", "RC ")}</dd></div>
          <div><dt className="st-note">Office</dt><dd className="mt-1 text-lg font-semibold">{address}</dd></div>
        </dl>
      </section>

      <section className="st-band grid gap-12 md:grid-cols-2 lg:gap-16">
        <div><h2>Vision</h2><p className="st-p">{vision}</p></div>
        <div><h2>Mission</h2><p className="st-p">{mission}</p></div>
      </section>
    </main>
  );
}
