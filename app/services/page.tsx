import Image from "next/image";
import Link from "next/link";

import { loadPublishedServices } from "@/lib/content/website-cms";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Construction Services in Abuja & Across Nigeria",
  description:
    "Building construction, civil engineering, renovation, steel fabrication, project management, facility maintenance and finishing services in Abuja and Nigeria.",
  path: "/services",
  keywords: ["construction services Abuja", "building contractor Abuja", "renovation contractor Abuja", "steel fabrication Abuja"],
});

const pictures = [
  { src: "/Images/Projects/Flawless/06.jpg", alt: "Two men fitting wood-finish wall panels", caption: "Fitting wall panels, Flawless Spa" },
  { src: "/Images/Projects/coco/06.jpg", alt: "Tiled showroom with blue glass and aluminium partitions", caption: "Showroom floor, ceiling and partitions, COCO Gwarimpa" },
  { src: "/Images/Projects/Jahi/05.jpg", alt: "Sliding window in an unfinished room", caption: "Sliding windows in, Jahi" },
];

export default async function ServicesPage() {
  const services = await loadPublishedServices();

  return (
    <main className="st pt-20">
      <section className="st-top">
        <h1>What we do</h1>
        <p className="st-p">Take us on for one part of a job or for all of it. We work in Abuja and elsewhere in Nigeria.</p>
      </section>

      <section className="px-5 md:px-8 xl:px-12">
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3">
          {pictures.map(({ src, alt, caption }, i) => (
            <figure key={src} className={i === 2 ? "hidden md:block" : ""}>
              <div className="st-pic h-64 md:h-96"><Image src={src} alt={alt} fill priority={i < 2} sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" /></div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="st-band">
        <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {services.map((service) => (
            <div key={service.id}>
              <dt className="text-2xl font-semibold">{service.title}</dt>
              <dd className="mt-2 max-w-[60ch] text-lg leading-relaxed text-[var(--cx-muted)]">{service.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="st-band st-tint">
        <h2>Before you call</h2>
        <p className="st-p">It helps to know where the site is, what you want built or fixed, and whether you have drawings or a BOQ. If you only have an idea, we can start from that.</p>
        <p className="mt-8"><Link href="/quote" className="cx-btn cx-btn-primary">Ask for a quote</Link></p>
      </section>
    </main>
  );
}
