import type { Metadata } from "next";
import { createSeoMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, ClipboardList } from "lucide-react";
import MaterialEstimator from "@/components/public/material-estimator";
import SpecialistMaterialEstimator from "@/components/public/specialist-material-estimator";
import styles from "./materials-mobile.module.css";
import PageHeaderPhoto from "@/components/ui/page-header-photo";

export const metadata: Metadata = createSeoMetadata({
  title: "Construction Material Calculator Nigeria",
  description: "Calculate construction material quantities for concrete, reinforcement, blockwork, plaster, screed, roofing, formwork, ceilings, electrical, plumbing, paving, waterproofing and structural steel.",
  path: "/estimator/materials",
  keywords: ["construction material calculator Nigeria","cement sand granite calculator","building material estimate Nigeria"],
});

export default function MaterialEstimatePage() {
  return (
    <main className="bg-[#F7F8FA] pt-20">
      <section className="relative overflow-hidden bg-[#071E33] px-5 py-12 text-white md:px-8">
        <PageHeaderPhoto src="https://mxjtxcajzopjahzqwwvf.supabase.co/storage/v1/object/public/content-media/projects/2-bedroom-residential-apartment/gallery-1796461948748-2zuzv.jpg" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2B544]">Charismak Cost Planner</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] md:text-5xl">Material Quantity Estimate</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/65">
              How much to buy for structural work, finishes, plumbing, electrical and more. Each result shows how it was worked out, the waste allowed and what it does not cover.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/estimator" className="inline-flex items-center gap-2 border border-white/20 px-4 py-3 text-xs font-bold text-white"><ArrowLeft className="h-4 w-4" />Estimator home</Link>
            <Link href="/estimator/detailed" className="inline-flex items-center gap-2 bg-[#C8A45D] px-4 py-3 text-xs font-bold text-[#071E33]"><ClipboardList className="h-4 w-4" />Detailed cost estimate</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#0D3B66]/10 bg-white px-5 py-5 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 text-xs font-bold">
          <a href="#structural-architectural-materials" className="border border-[#0D3B66]/15 px-4 py-2 text-[#0D3B66]">Structure, facade & finishes</a>
          <a href="#services-specialist-materials" className="border border-[#0D3B66]/15 px-4 py-2 text-[#0D3B66]">MEP, steel, openings & external works</a>
        </div>
      </section>

      <div id="structural-architectural-materials" className={`${styles.materialCards} scroll-mt-24`}><MaterialEstimator /></div>
      <div id="services-specialist-materials" className={`${styles.specialistCards} scroll-mt-24`}><SpecialistMaterialEstimator /></div>
    </main>
  );
}
