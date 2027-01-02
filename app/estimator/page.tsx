import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seo";
import Link from "next/link";
import QuickEstimateHome from "@/components/public/quick-estimate-home";

export const metadata: Metadata = createSeoMetadata({
  title: "Nigeria Construction Cost Estimator",
  description: "Estimate building and construction costs in Nigeria with quick budgets, detailed cost planning and material quantity calculators for structural work, finishes, MEP, steel and external works.",
  path: "/estimator",
  keywords: ["construction cost estimator Nigeria","building cost calculator Nigeria","construction calculator Nigeria"],
});

export default function EstimatorPage() {
  return (
    <main className="overflow-hidden bg-[#F7F8FA] pt-20">
      <section className="st st-top">
        <h1>What will it cost to build?</h1>
        <p className="st-p">Three ways to find out, depending on how much you already know. None of them needs an account.</p>
        <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
          <div><dt className="text-xl font-semibold"><a href="#quick-estimate" className="st-a">Quick estimate</a></dt><dd className="mt-2 leading-relaxed text-[var(--cx-muted)]">Answer a few questions below and get a planning range.</dd></div>
          <div><dt className="text-xl font-semibold"><Link href="/estimator/detailed" className="st-a">Detailed estimate</Link></dt><dd className="mt-2 leading-relaxed text-[var(--cx-muted)]">Add measured quantities, specifications and how it will be built for a closer figure.</dd></div>
          <div><dt className="text-xl font-semibold"><Link href="/estimator/materials" className="st-a">Material quantities</Link></dt><dd className="mt-2 leading-relaxed text-[var(--cx-muted)]">Work out the concrete, blocks, reinforcement, roofing and finishes for one piece of work.</dd></div>
        </dl>
      </section>

      <QuickEstimateHome />

      <section className="st st-band">
        <h2>Before you rely on the figure</h2>
        <p className="st-p">A quick estimate is for early planning. Before you treat a budget as final, have the drawings, measured quantities, site conditions, specification and current rates checked.</p>
        <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/contact" className="cx-btn cx-btn-primary">Ask us to price it</Link>
          <Link href="/prices" className="st-a">Look up material prices</Link>
        </p>
      </section>
    </main>
  );
}
