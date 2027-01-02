"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { COMPANY_PHONE, COMPANY_WHATSAPP_DIGITS } from "@/lib/company-phone";
import { projects, services } from "../site-data";

export default function QuotePage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      referenceProject: formData.get("referenceProject"),
      details: formData.get("details"),
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || "Failed to send");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error(error);
      setErrorMessage(error instanceof Error && error.message !== "Failed to send" ? error.message : "");
      setStatus("error");
    }
  }

  return (
    <main className="st pt-20">
      <section className="st-top grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h1>Ask for a quote</h1>
          <p className="st-p">Tell us where the site is, what you want done and what you already have: drawings, a BOQ, a budget, or only the idea. We may need to visit the site before we can price it.</p>
          <p className="st-p">
            Prefer to talk? Call or WhatsApp <a href={`https://wa.me/${COMPANY_WHATSAPP_DIGITS}`} target="_blank" rel="noreferrer" className="st-a whitespace-nowrap">{COMPANY_PHONE}</a>. To send drawings, use the <a href="/contact" className="st-a">contact form</a>, which takes files.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="st-field">Your name<input name="name" required autoComplete="name" /></label>
            <label className="st-field">Phone or WhatsApp<input name="phone" required type="tel" autoComplete="tel" /></label>
          </div>
          <label className="st-field">Email<input name="email" required type="email" autoComplete="email" /></label>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="st-field">What do you need?
              <select name="service" required defaultValue="">
                <option value="" disabled>Choose one</option>
                {services.map((service) => <option key={service.title}>{service.title}</option>)}
              </select>
            </label>
            <label className="st-field">Is it like one of these? (optional)
              <select name="referenceProject" defaultValue="">
                <option value="">Not sure</option>
                {projects.map((project) => <option key={project.slug}>{project.title}</option>)}
                <option value="New Custom Project">No, something different</option>
              </select>
            </label>
          </div>
          <label className="st-field">About the job<textarea name="details" required rows={7} aria-describedby="details-help" /><span id="details-help" className="st-note mt-2 block font-normal">Site location, rough budget, when you want to start, and what you already have.</span></label>

          <button disabled={status === "loading"} className="cx-btn cx-btn-primary justify-center justify-self-start disabled:opacity-60">
            {status === "loading" ? <>Sending… <Loader2 className="h-5 w-5 animate-spin" /></> : "Send my request"}
          </button>

          <div aria-live="polite">
            {status === "success" ? <p className="bg-[#E7F6EE] p-4 text-[#145A37]">Thank you. We have your request and will contact you about it.</p> : null}
            {status === "error" ? <p className="bg-[#FDECEA] p-4 text-[#7A1A05]">{errorMessage || "Your request did not go through. Try again, or send it to us on WhatsApp."}</p> : null}
          </div>
        </form>
      </section>
    </main>
  );
}
