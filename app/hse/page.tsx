import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  HardHat,
  ShieldCheck,
} from "lucide-react";
import { createSeoMetadata } from "@/lib/seo";
import PageHeaderPhoto from "@/components/ui/page-header-photo";

export const metadata = createSeoMetadata({
  title: "Construction Health, Safety & Quality (HSE)",
  description:
    "How Charismak manages construction health and safety, quality assurance, environmental responsibility and site supervision on projects in Abuja and Nigeria.",
  path: "/hse",
  keywords: ["construction HSE Nigeria", "construction quality assurance Abuja", "site safety Nigeria"],
});

const hseItems = [
  {
    title: "Health & Safety",
    icon: HardHat,
    text: "Site work is supervised, and we look at the risks of each activity before people start on it.",
  },
  {
    title: "Quality Assurance",
    icon: ShieldCheck,
    text: "We review materials, check the work while it is going on, and inspect the finishes before handover.",
  },
  {
    title: "Environmental Responsibility",
    icon: ClipboardCheck,
    text: "We keep the site clean, control waste, and handle and store materials with care.",
  },
  {
    title: "Controlled Delivery",
    icon: BadgeCheck,
    text: "We plan and record the work, so it is clear who is responsible for what.",
  },
];

export default function HsePage() {
  return (
    <main className="cx-skin overflow-hidden bg-white pt-20">
      <section className="relative overflow-hidden bg-[#071E33] px-5 py-24 text-white md:px-8 lg:py-32">
        <PageHeaderPhoto src="https://mxjtxcajzopjahzqwwvf.supabase.co/storage/v1/object/public/content-media/projects/2-bedroom-residential-apartment/gallery-1796461927323-uacl3.jpg" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-[#F2B544]">Health, Safety, Environment & Quality</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Build safely.
            <span className="mt-2 block text-[#E8C77F]">Deliver responsibly.</span>
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-white/72 md:text-lg">
            Safety and quality are part of the daily work on site, not a form we fill in afterwards.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8FA] px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#C8A45D]">Our Standards</p>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#071E33] md:text-5xl">
                Four principles behind better site delivery.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-[#3A4653] lg:justify-self-end">
              An untidy or unsafe site also produces poor work, so we look after all four together.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {hseItems.map(({ title, text, icon: Icon }, index) => (
              <article key={title} className="group bg-white p-8 shadow-[0_10px_35px_rgba(7,30,51,0.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(7,30,51,0.11)]">
                <div className="flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center bg-[#0D3B66] text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold tracking-[0.2em] text-[#C8A45D]">0{index + 1}</span>
                </div>
                <h2 className="mt-8 text-2xl font-semibold tracking-[-0.02em] text-[#071E33]">{title}</h2>
                <div className="mt-4 h-px w-12 bg-[#C8A45D]" />
                <p className="mt-5 leading-8 text-[#3A4653]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#C8A45D]">Quality Philosophy</p>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#071E33] md:text-5xl">
              Quality is the result of many controlled decisions.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-[#3A4653]">
              Good work starts with the right drawings and the right materials. It then needs skilled hands, someone supervising, and an inspection before the work is covered up. If one of these is missing, it shows later.
            </p>
            <div className="mt-8 grid gap-px overflow-hidden border border-[#0D3B66]/10 bg-[#0D3B66]/10 sm:grid-cols-2">
              {["Material awareness", "Workmanship control", "Site supervision", "Transparent reporting"].map((item) => (
                <div key={item} className="bg-[#F7F8FA] p-6">
                  <p className="font-semibold text-[#071E33]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#071E33] px-5 py-16 text-white md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#F2B544]">Our Commitment</p>
            <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.03em] md:text-5xl">
              Plan carefully. Supervise properly. Hand over responsibly.
            </h2>
          </div>
          <Link href="/quote" className="inline-flex shrink-0 items-center gap-3 bg-[#C8A45D] px-7 py-4 text-sm font-bold text-[#071E33] transition hover:bg-white">
            Discuss a Project <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
