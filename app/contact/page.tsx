import ContactEstimateFromQuery from "@/components/public/contact-estimate-from-query";
import { company } from "../site-data";
import { loadWebsiteContent } from "@/lib/content/website-cms";
import { createSeoMetadata } from "@/lib/seo";

export const metadata = createSeoMetadata({
  title: "Contact Us – Construction Company in Maitama, Abuja",
  description:
    "Call, WhatsApp or email Charismak Project Nigeria Limited in Maitama, Abuja about construction, renovation, fabrication, estimating or project management.",
  path: "/contact",
});

export const revalidate = 300;

const textValue = (value: unknown, fallback: string) => {
  if (typeof value === "string") return value || fallback;
  if (value && typeof value === "object" && "text" in value) {
    const text = String((value as { text?: unknown }).text ?? "").trim();
    return text || fallback;
  }
  return fallback;
};

export default async function ContactPage() {
  const records = await loadWebsiteContent("contact");
  const byKey = new Map(records.map((record) => [record.contentKey, record.value]));
  const phone = textValue(byKey.get("company.phone"), company.phones[0]);
  const email = textValue(byKey.get("company.email"), company.email);
  const address = textValue(byKey.get("company.address"), company.addresses[0]);

  const digits = phone.replace(/\D/g, "");

  return (
    <main className="st pt-20">
      <section className="st-top grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h1>Contact us</h1>
          <p className="st-p">Call, send a WhatsApp, or fill in the form. You can attach drawings, a BOQ or photos of the site.</p>
          <dl className="mt-10 grid gap-6 text-xl font-semibold">
            <div><dt className="st-note font-normal">Phone and WhatsApp</dt><dd className="mt-1"><a href={`tel:+${digits}`} className="st-a">{phone}</a></dd><dd className="mt-1 text-base"><a href={`https://wa.me/${digits}`} target="_blank" rel="noreferrer" className="st-a">Open WhatsApp</a></dd></div>
            <div><dt className="st-note font-normal">Email</dt><dd className="mt-1 break-words"><a href={`mailto:${email}`} className="st-a">{email}</a></dd></div>
            <div><dt className="st-note font-normal">Office</dt><dd className="mt-1">{address}</dd></div>
          </dl>
        </div>
        <ContactEstimateFromQuery />
      </section>
    </main>
  );
}
