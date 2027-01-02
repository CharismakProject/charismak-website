import Link from "next/link";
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
  const email = textValue(byKey.get("company.email"), company.email);
  const phone = textValue(byKey.get("company.phone"), company.phones[0]);
  const address = textValue(byKey.get("company.address"), company.addresses[0]);
  const whatsappDigits = phone.replace(/\D/g, "") || COMPANY_WHATSAPP_DIGITS;
  const whatsappLink = `https://wa.me/${whatsappDigits}?text=Hello%20Charismak%20Project%2C%20I%20would%20like%20to%20discuss%20a%20construction%20project.`;

  return (
    <footer className="cx-footer bg-[var(--cx-void)] px-5 py-14 text-white md:px-8 xl:px-12">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_0.7fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-3xl md:text-4xl">Planning to build?</h2>
          <p className="mt-3 max-w-[46ch] leading-relaxed text-white/85">Send us the location and what you have so far. Drawings help, but they are not essential.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/quote" className="cx-btn cx-btn-primary">Ask for a quote</Link>
            <Link href={whatsappLink} target="_blank" className="cx-btn cx-btn-ghost">WhatsApp us</Link>
          </div>
        </div>
        <address className="not-italic leading-relaxed">
          <p className="text-lg font-semibold">Charismak Project Nigeria Limited</p>
          <p className="mt-2 text-white/85">{address}</p>
          <p className="mt-4"><a href={`tel:+${whatsappDigits}`} className="underline underline-offset-4">{phone}</a></p>
          <p className="mt-1"><a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a></p>
        </address>
        <ul className="grid content-start gap-2.5 text-white/85" aria-label="Company pages">
            <li><Link className="hover:underline" href="/about">About</Link></li>
            <li><Link className="hover:underline" href="/services">Services</Link></li>
            <li><Link className="hover:underline" href="/projects">Projects</Link></li>
            <li><Link className="hover:underline" href="/leadership">Our people</Link></li>
            <li><Link className="hover:underline" href="/hse">Safety and quality</Link></li>
            <li><Link className="hover:underline" href="/contact">Contact</Link></li>
        </ul>
        <ul className="grid content-start gap-2.5 text-white/85" aria-label="Tools">
            <li><Link className="hover:underline" href="/estimator">Cost estimator</Link></li>
            <li><Link className="hover:underline" href="/prices">Prices and suppliers</Link></li>
            <li><Link className="hover:underline" href="/rates">Construction rate bank</Link></li>
            <li><Link className="hover:underline" href="/construction-studio/design">Construction Studio</Link></li>
            <li><Link className="hover:underline" href="/construction-explorer">Learn construction in 3D</Link></li>
            <li><Link className="hover:underline" href="/prices#suppliers">Supplier register</Link></li>
            <li><Link className="hover:underline" href="/blog">Constru News Channel</Link></li>
            <li><Link className="hover:underline" href="/courses">Courses and study guides</Link></li>
        </ul>
      </div>
      <p className="mt-12 text-sm text-white/80">© {new Date().getFullYear()} Charismak Project Nigeria Limited, {company.rcNumber.replace("RC No: ", "RC ")}</p>
    </footer>
  );
}
