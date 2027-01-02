import Image from "next/image";

import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Construction Health, Safety & Quality (HSE)",
  description:
    "How Charismak manages construction health and safety, quality assurance, environmental responsibility and site supervision on projects in Abuja and Nigeria.",
  path: "/hse",
  keywords: ["construction HSE Nigeria", "construction quality assurance Abuja", "site safety Nigeria"],
});

const points = [
  ["Safety", "Site work is supervised, and the risks of each activity are considered before people start on it."],
  ["Workmanship", "We review materials, check the work while it is going on, and inspect the finishes before handover."],
  ["Waste and tidiness", "Sites are kept clean. Waste is controlled and materials are handled and stored with care."],
  ["Records", "We plan and document the work, so it is clear who is responsible for what."],
];

export default function HsePage() {
  return (
    <main className="st pt-20">
      <section className="st-top grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1>Safety and quality on site</h1>
          <dl className="mt-10 grid gap-8">
            {points.map(([title, text]) => (
              <div key={title}><dt className="text-xl font-semibold">{title}</dt><dd className="mt-1.5 max-w-[60ch] text-lg leading-relaxed text-[var(--cx-muted)]">{text}</dd></div>
            ))}
          </dl>
        </div>
        <figure>
          <div className="st-pic aspect-[4/5]"><Image src="https://mxjtxcajzopjahzqwwvf.supabase.co/storage/v1/object/public/content-media/projects/2-bedroom-residential-apartment/gallery-1796461927323-uacl3.jpg" alt="Setting foundation blocks to a string line" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
          <figcaption>Laying foundation blocks at Mpape, Abuja</figcaption>
        </figure>
      </section>
    </main>
  );
}
