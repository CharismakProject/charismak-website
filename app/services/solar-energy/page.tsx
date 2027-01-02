import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import EfficientHouse from "@/components/energy/efficient-house";
import SolarCompound from "@/components/energy/solar-compound";
import JsonLd from "@/components/seo/json-ld";
import { CxSection } from "@/components/ui/cx";
import { COMPANY_WHATSAPP_DIGITS } from "@/lib/company-phone";
import { ENERGY_QUOTE_PATH, ENERGY_SERVICE_PATH, ENERGY_SERVICE_TITLE } from "@/lib/energy-service";
import { absoluteUrl, breadcrumbJsonLd, createSeoMetadata, SITE_URL } from "@/lib/seo";

const description =
  "Solar carports, yard and roof solar, and energy-efficient homes in Abuja and across Nigeria. Steel, foundations, building work and solar planned as one job.";

export const metadata = createSeoMetadata({
  title: "Solar Carports, Home Solar & Energy-Efficient Homes in Abuja",
  description,
  path: ENERGY_SERVICE_PATH,
  keywords: ["solar carport Abuja", "solar carport Nigeria", "ground-mounted solar Nigeria", "solar installation Abuja", "home solar system Nigeria", "energy-efficient building Nigeria", "solar contractor Abuja", "green building Abuja"],
});

const places = [
  {
    title: "Over your car park",
    text: "A steel canopy shades the cars and makes power, with nothing added to the house roof. It suits homes, offices, schools and estates.",
    check: "Needs foundations and steel designed for the wind.",
  },
  {
    title: "In your yard",
    text: "Panels stand on a ground frame, so they are easy to clean and can face the best direction. It suits larger compounds, farms and clinics.",
    check: "Needs open ground without shade, and security.",
  },
  {
    title: "On your roof",
    text: "Often the lowest-cost option, because the structure is already there and no land is used.",
    check: "Needs a sound roof with enough unshaded space.",
  },
];

const features = [
  ["Solar panels", "on a roof checked to carry them"],
  ["Ceiling insulation", "to slow the heat coming through the roof"],
  ["Wide roof overhangs", "to keep direct sun off walls and windows"],
  ["Openings on opposite sides", "so air can move through the rooms"],
  ["Efficient lights and cooling", "that need less power to do the same job"],
  ["Inverter and battery space", "ventilated, secure and away from living areas"],
];

const steps = [
  ["Check", "We list what you need to power and for how long, then inspect the roof, yard, parking area and wiring."],
  ["Design", "We choose the best place for the panels and point out changes that cut your power use, so you don’t pay for a bigger system than you need."],
  ["Price", "Your quotation shows the equipment, steel and foundations, labour and warranties separately, and says what the system will not run."],
  ["Build", "We fabricate and erect the structure. A NEMSA-certified electrical contractor installs the system, and it is inspected before it is switched on."],
];

const questions = [
  {
    q: "Carport, yard or roof: which should I choose?",
    a: "If your roof is sound and unshaded, it is usually cheapest. Choose a carport if you also want covered parking or your roof is old or shaded. Choose the yard if you have open, secure land.",
  },
  {
    q: "Does a solar carport need approval?",
    a: "It may, depending on your plot, your estate’s rules and the size of the structure. We check what applies before any steel is cut.",
  },
  {
    q: "Can solar run my air conditioner?",
    a: "Yes, if the system is sized for it. Air conditioners use far more power than lights, fans or a television, and running them at night needs much more battery. We work this out with you before pricing.",
  },
  {
    q: "Should I plan for solar if I’m only starting to build?",
    a: "Yes. Roof direction, roof strength, cable routes and a battery space cost little to plan now and more to change later, even if you buy the panels another year.",
  },
];

const whatsapp = `https://wa.me/${COMPANY_WHATSAPP_DIGITS}?text=${encodeURIComponent("Hello Charismak Project, I would like to discuss solar power or an energy-efficient building.")}`;

export default function SolarEnergyPage() {
  return (
    <main className="cx-page cx-flip overflow-hidden pt-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: ENERGY_SERVICE_TITLE,
          description,
          url: absoluteUrl(ENERGY_SERVICE_PATH),
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: [{ "@type": "City", name: "Abuja" }, { "@type": "Country", name: "Nigeria" }],
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: ENERGY_SERVICE_TITLE, path: ENERGY_SERVICE_PATH }])} />

      <CxSection>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h1 className="cx-title text-4xl sm:text-6xl xl:text-7xl">
              Solar for your car park, yard
              <span className="block text-[var(--cx-gold)]">or roof.</span>
            </h1>
            <p className="cx-lead mt-7 max-w-2xl text-base md:text-lg">
              Good solar needs more than panels. It needs the right place, a strong structure and a building that doesn’t waste power. We plan the steel, foundations, building work and solar as one job.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="cx-btn cx-btn-primary">Ask on WhatsApp <MessageCircle className="h-4 w-4" /></a>
              <Link href={ENERGY_QUOTE_PATH} className="cx-btn cx-btn-ghost">Request a Quote <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="overflow-hidden border border-white/10"><SolarCompound /></div>
        </div>
      </CxSection>

      <CxSection alt>
        <h2 className="cx-title text-3xl md:text-5xl">Where your panels can go</h2>
        <ol className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          {places.map(({ title, text, check }, index) => (
            <li key={title} className="flex flex-col bg-[var(--cx-void)] p-7">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#B3230C] text-sm font-bold text-[#fff]">{index + 1}</span>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-white/80">{text}</p>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm font-medium leading-6 text-white">{check}</p>
            </li>
          ))}
        </ol>
      </CxSection>

      <CxSection>
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="overflow-hidden border border-white/10"><EfficientHouse /></div>
          <div>
            <h2 className="cx-title text-3xl md:text-5xl">A home that needs less power</h2>
            <p className="cx-lead mt-5 text-base">
              We plan these into new homes and add what suits an existing one. A lower load can mean a smaller solar system.
            </p>
            <ol className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {features.map(([name, detail], index) => (
                <li key={name} className="flex gap-3 text-sm leading-6 text-white/80">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#B3230C] text-xs font-bold text-[#fff]">{index + 1}</span>
                  <span><strong className="text-white">{name}</strong> {detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </CxSection>

      <CxSection alt>
        <h2 className="cx-title text-3xl md:text-5xl">How it works</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(([title, text], index) => (
            <li key={title} className="border-t-2 border-[var(--cx-gold)] pt-5">
              <h3 className="text-xl font-semibold text-white">{index + 1}. {title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/80">{text}</p>
            </li>
          ))}
        </ol>
      </CxSection>

      <CxSection>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="cx-title text-3xl md:text-4xl">Before you decide</h2>
            <dl className="mt-8 space-y-7">
              {questions.map(({ q, a }) => (
                <div key={q}>
                  <dt className="font-semibold text-white">{q}</dt>
                  <dd className="mt-2 text-sm leading-7 text-white/80">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="self-start border border-white/10 bg-[var(--cx-deep)] p-7 md:p-10">
            <h2 className="cx-title text-3xl md:text-4xl">For NGOs, schools, clinics and developers</h2>
            <p className="cx-lead mt-5 text-base">
              We can price and manage the building work and the solar work as one scope, with an itemised bill of quantities, a work programme, progress reports and a handover file. Covered parking, walkways and open yards can all carry panels.
            </p>
            <Link href={ENERGY_QUOTE_PATH} className="cx-btn cx-btn-primary mt-8">Send Your Requirements <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </CxSection>
    </main>
  );
}
