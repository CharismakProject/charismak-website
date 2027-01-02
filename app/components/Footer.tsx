import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { company } from "../site-data";
import { loadWebsiteContent } from "@/lib/content/website-cms";
import { COMPANY_WHATSAPP_DIGITS } from "@/lib/company-phone";

const textValue = (value: unknown, fallback: string) => {
  if (typeof value === "string") return value || fallback;
  if (value && typeof value === "object" && "text" in value) {
    const text = String((value as { text?: unknown }).text ?? "").trim();
    return text || fallback;
  }
  return fallback;
};

export default async function Footer() {
  const records = await loadWebsiteContent();
  const byKey = new Map(records.map((record) => [record.contentKey, record.value]));
  const about = textValue(byKey.get("company.about"), company.about);
  const email = textValue(byKey.get("company.email"), company.email);
  const phone = textValue(byKey.get("company.phone"), company.phones[0]);
  const address = textValue(byKey.get("company.address"), company.addresses[0]);
  const whatsappDigits = phone.replace(/\D/g, "") || COMPANY_WHATSAPP_DIGITS;
  const whatsappLink = `https://wa.me/${whatsappDigits}?text=Hello%20Charismak%20Project%2C%20I%20would%20like%20to%20discuss%20a%20construction%20project.`;

  return (
    <footer className="cx-footer border-t border-white/10 bg-[var(--cx-void)] text-white">
      <section className="border-b border-white/10 px-5 py-16 md:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="cx-title max-w-4xl text-4xl md:text-7xl">
              Let’s build something that works well and lasts.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/80">
              Construction, renovation, engineering and project management with clear planning, close site supervision and practical attention to cost.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="cx-btn cx-btn-primary"
            >
              Start a Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={whatsappLink}
              target="_blank"
              className="cx-btn cx-btn-ghost"
            >
              WhatsApp <Phone className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
          <div>
            <h3 className="text-xl font-black tracking-[0.08em]">CHARISMAK</h3>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--cx-gold)]">Project Nigeria Limited</p>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/75">{about}</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-white/75">{company.rcNumber}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--cx-gold)]">Company</h4>
            <div className="mt-6 flex flex-col gap-3 text-sm text-white/75">
              <Link className="hover:text-white" href="/about">About</Link>
              <Link className="hover:text-white" href="/services">Services</Link>
              <Link className="hover:text-white" href="/services/solar-energy">Solar &amp; Energy Efficiency</Link>
              <Link className="hover:text-white" href="/projects">Projects</Link>
              <Link className="hover:text-white" href="/leadership">Leadership</Link>
              <Link className="hover:text-white" href="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--cx-gold)]">Digital Tools</h4>
            <div className="mt-6 flex flex-col gap-3 text-sm text-white/75">
              <Link className="hover:text-white" href="/estimator">Estimator</Link>
              <Link className="hover:text-white" href="/prices">Prices & Suppliers</Link>
              <Link className="hover:text-white" href="/rates">Construction Rate Bank</Link>
              <Link className="hover:text-white" href="/construction-studio/design">Construction Studio</Link>
              <Link className="hover:text-white" href="/construction-explorer">Learn construction in 3D</Link>
              <Link className="hover:text-white" href="/prices#suppliers">Supplier register</Link>
              <Link className="hover:text-white" href="/blog">Constru News Channel</Link>
              <Link className="hover:text-white" href="/courses">Courses &amp; Study Guides</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--cx-gold)]">Contact</h4>
            <div className="mt-6 space-y-5 text-sm text-white/75">
              <Link href={`mailto:${email}`} className="flex gap-3 hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-[var(--cx-gold)]" />
                <span>{email}</span>
              </Link>
              <p className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--cx-gold)]" />
                <span>{phone}</span>
              </p>
              <p className="flex gap-3 leading-6">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cx-gold)]" />
                <span>{address}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-white/75 md:flex-row">
          <p>© {new Date().getFullYear()} Charismak Project Nigeria Limited. All rights reserved.</p>
          <p>RC 1982890 · Maitama, Abuja</p>
        </div>
      </section>
    </footer>
  );
}
