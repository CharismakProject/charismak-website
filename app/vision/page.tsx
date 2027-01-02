import Link from "next/link";

import { company } from "../site-data";
import { loadWebsiteContent } from "@/lib/content/website-cms";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Vision, Mission & Values",
  description:
    "The vision, mission and core values behind Charismak Project Nigeria Limited's construction delivery, project management and professional standards.",
  path: "/vision",
});

const textValue = (value: unknown, fallback: string) => {
  if (typeof value === "string") return value || fallback;
  if (value && typeof value === "object" && "text" in value) {
    const text = String((value as { text?: unknown }).text ?? "").trim();
    return text || fallback;
  }
  return fallback;
};

export default async function VisionPage() {
  const records = await loadWebsiteContent("company");
  const byKey = new Map(records.map((record) => [record.contentKey, record.value]));

  return (
    <main className="st pt-20">
      <section className="st-top">
        <h1>Vision, mission and values</h1>
      </section>
      <section className="grid gap-12 px-5 pb-20 md:grid-cols-3 md:px-8 lg:gap-16 xl:px-12">
        <div><h2>Vision</h2><p className="st-p">{textValue(byKey.get("company.vision"), company.vision)}</p></div>
        <div><h2>Mission</h2><p className="st-p">{textValue(byKey.get("company.mission"), company.mission)}</p></div>
        <div><h2>Values</h2><ul className="st-p grid gap-1">{company.values.map((value) => <li key={value}>{value}</li>)}</ul><p className="mt-6"><Link href="/about" className="st-a">About the company</Link></p></div>
      </section>
    </main>
  );
}
