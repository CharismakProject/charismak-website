import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seo";
import Link from "next/link";
import PublicFeasibilityEstimatorV3 from "@/components/public/public-feasibility-estimator-v3";

export const metadata: Metadata = createSeoMetadata({
  title: "Detailed Construction Cost Estimator Nigeria",
  description: "Build a detailed preliminary construction cost estimate in Nigeria for new buildings, renovation, steel fabrication, finishes, MEP, external works and furniture.",
  path: "/estimator/detailed",
  keywords: ["detailed building cost estimator Nigeria","construction budget Nigeria","building estimate Nigeria"],
});

const modules = [
  "New building cost planning",
  "Renovation & remodelling",
  "Structural steel & fabrication",
  "Finishes & fitted elements",
  "Furniture & joinery",
  "External works",
  "MEP services",
  "Detailed estimate by Charismak",
];

export default function DetailedEstimatorPage() {
  return (
    <main className="overflow-hidden bg-[#F7F8FA] pt-20">
      <section className="st st-top">
        <h1>Detailed cost estimate</h1>
        <p className="st-p">Answer the questions you can. You get a preliminary cost range, broken down by building element, based on the type of project, its size, rooms, specification and location.</p>
        <p className="st-p">You do not need an account. Use the figure for planning only: a price for your own project still needs drawings, measured quantities and current quotations.</p>
        <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4"><a href="#quick-building-cost" className="cx-btn cx-btn-primary">Start the estimate</a><Link href="/estimator" className="st-a">Other ways to estimate</Link></p>
      </section>

      <PublicFeasibilityEstimatorV3 />

      <section id="how-it-works" className="st st-band">
        <h2>What you can estimate</h2>
        <ul className="mt-6 grid gap-x-12 gap-y-3 text-lg sm:grid-cols-2 lg:grid-cols-4">{modules.map((module) => <li key={module}>{module}</li>)}</ul>
        <h2 className="mt-16">When you need a firmer figure</h2>
        <p className="st-p">Send us the drawings or BOQ. We can review the scope and prepare an estimate or quotation for your project.</p>
        <p className="mt-8"><Link href="/contact" className="cx-btn cx-btn-primary">Ask us to price it</Link></p>
      </section>
    </main>
  );
}
