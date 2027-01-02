import Link from "next/link";
import { ArrowRight, Home, MessageCircle, Sun, Wrench } from "lucide-react";

import EfficientHouse from "@/components/energy/efficient-house";
import JsonLd from "@/components/seo/json-ld";
import { CxSection } from "@/components/ui/cx";
import { COMPANY_WHATSAPP_DIGITS } from "@/lib/company-phone";
import { ENERGY_QUOTE_PATH, ENERGY_SERVICE_PATH, ENERGY_SERVICE_TITLE } from "@/lib/energy-service";
import { absoluteUrl, breadcrumbJsonLd, createSeoMetadata, SITE_URL } from "@/lib/seo";

const description =
  "Solar power for homes and energy-efficient building in Abuja and across Nigeria: load check, system sizing, roof check, installation and cooler, lower-energy homes.";

export const metadata = createSeoMetadata({
  title: "Solar Power & Energy-Efficient Homes in Abuja",
  description,
  path: ENERGY_SERVICE_PATH,
  keywords: ["solar installation Abuja", "home solar system Nigeria", "energy-efficient building Nigeria", "solar contractor Abuja", "green building Abuja"],
});

const offers = [
  {
    title: "Solar power for homes",
    text: "Panels, inverter and batteries sized for what you actually run, so the essentials stay on when the grid goes off.",
    icon: Sun,
  },
  {
    title: "New energy-efficient homes",
    text: "Shading, airflow, insulation and solar wiring planned into the drawings, before they become expensive to add.",
    icon: Home,
  },
  {
    title: "Upgrades to existing buildings",
    text: "Roof and ceiling insulation, window shading, efficient lighting and cooling, then solar if it still makes sense.",
    icon: Wrench,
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
  ["Check", "We list what you need to power, for how long, and inspect the roof and wiring."],
  ["Reduce", "We point out the changes that cut your power use, so you don’t pay for a bigger system than you need."],
  ["Price", "You get an itemised quotation showing the equipment, capacity, installation and warranties."],
  ["Install", "A NEMSA-certified electrical contractor installs the system. It is inspected before it is switched on."],
];

const questions = [
  {
    q: "Can solar run my air conditioner?",
    a: "Yes, if the system is sized for it. Air conditioners use far more power than lights, fans or a television, and running them at night needs much more battery. We work this out with you before pricing.",
  },
  {
    q: "Will I still need the grid or a generator?",
    a: "It depends on your load and budget. Many homes keep the grid as a second source for long cloudy periods. We will tell you what the system can and cannot carry.",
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
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <h1 className="cx-title text-4xl sm:text-6xl xl:text-7xl">
              Homes that need less power,
              <span className="block text-[var(--cx-gold)]">and make their own.</span>
            </h1>
            <p className="cx-lead mt-7 max-w-2xl text-base md:text-lg">
              We can build or upgrade your home to stay cooler on less electricity, then size solar power to match. The aim is steadier power and less spent on fuel.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="cx-btn cx-btn-primary">Ask on WhatsApp <MessageCircle className="h-4 w-4" /></a>
              <Link href={ENERGY_QUOTE_PATH} className="cx-btn cx-btn-ghost">Request a Quote <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <figure>
            <div className="overflow-hidden border border-white/10"><EfficientHouse /></div>
            <ol className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {features.map(([name, detail], index) => (
                <li key={name} className="flex gap-3 text-sm leading-6 text-white/80">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#B3230C] text-xs font-bold text-[#fff]">{index + 1}</span>
                  <span><strong className="text-white">{name}</strong> {detail}</span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </CxSection>

      <CxSection alt>
        <h2 className="cx-title text-3xl md:text-5xl">What we can do for you</h2>
        <div className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
          {offers.map(({ title, text, icon: Icon }) => (
            <article key={title} className="bg-[var(--cx-void)] p-7">
              <Icon className="h-7 w-7 text-[#1F6FB2]" />
              <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/80">{text}</p>
            </article>
          ))}
        </div>
      </CxSection>

      <CxSection>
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

      <CxSection alt>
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
          <div className="self-start border border-white/10 bg-[var(--cx-void)] p-7 md:p-10">
            <h2 className="cx-title text-3xl md:text-4xl">For NGOs, schools, clinics and developers</h2>
            <p className="cx-lead mt-5 text-base">
              We can price and manage the building work and the solar work as one scope, with an itemised bill of quantities, a work programme, progress reports and a handover file.
            </p>
            <Link href={ENERGY_QUOTE_PATH} className="cx-btn cx-btn-primary mt-8">Send Your Requirements <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </CxSection>
    </main>
  );
}
