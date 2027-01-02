"use client";

import { useState } from "react";

import { checkAttachments } from "@/lib/enquiry/validation";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function ContactEstimateForm({
  initialService = "Construction enquiry",
  initialLocation = "",
  initialEstimate = "",
}: {
  initialService?: string;
  initialLocation?: string;
  initialEstimate?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService);
  const [location, setLocation] = useState(initialLocation);
  const [preferredContact, setPreferredContact] = useState("Phone / WhatsApp");
  const [details, setDetails] = useState(initialEstimate);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const attachmentError = checkAttachments(files.map((file) => ({ name: file.name, size: file.size, type: file.type })));
    if (attachmentError) {
      setStatus("error");
      setMessage(attachmentError);
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const form = new FormData();
      form.set("name", name);
      form.set("phone", phone);
      form.set("email", email);
      form.set("service", service);
      form.set("location", location);
      form.set("preferredContact", preferredContact);
      form.set("details", details);
      files.slice(0, 3).forEach((file) => form.append("attachments", file));

      const response = await fetch("/api/contact-estimate", { method: "POST", body: form });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "The enquiry could not be sent.");
      setStatus("success");
      setMessage("Thank you. We have your message.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The enquiry could not be sent. Please try again.");
    }
  };

  return (
    <form onSubmit={submit} className="grid content-start gap-6">
      {initialEstimate ? <p className="bg-[var(--cx-deep)] p-4">Your estimate is in the “About the job” box below. Change anything you like before you send it.</p> : null}
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="st-field">Your name<input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} /></label>
        <label className="st-field">Phone or WhatsApp<input required type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} /></label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="st-field">Email<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
        <label className="st-field">How should we reply?<select value={preferredContact} onChange={(event) => setPreferredContact(event.target.value)}><option>Phone / WhatsApp</option><option>Email</option><option>Either</option></select></label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="st-field">What do you need?<input required value={service} onChange={(event) => setService(event.target.value)} /></label>
        <label className="st-field">Where is the site?<input value={location} onChange={(event) => setLocation(event.target.value)} /></label>
      </div>
      <label className="st-field">About the job<textarea required rows={7} value={details} onChange={(event) => setDetails(event.target.value)} /></label>
      <label className="block bg-[var(--cx-deep)] p-5 font-semibold">
        Attach drawings, a BOQ or photos
        <span className="st-note mt-1 block font-normal">Up to 3 PDF, image, Excel (.xlsx) or Word (.docx) files, 4 MB in total. For bigger drawings, paste a Google Drive or Dropbox link in the box above.</span>
        <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.xlsx,.docx" onChange={(event) => setFiles(Array.from(event.target.files ?? []).slice(0, 3))} className="mt-3 block w-full text-base font-normal" />
        {files.length ? <span className="st-note mt-2 block font-normal">Selected: {files.map((file) => file.name).join(", ")}</span> : null}
      </label>

      {message ? <div className={`flex gap-3 border p-4 text-base ${status === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-700"}`}>{status === "success" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : null}<span>{message}</span></div> : null}

      <button type="submit" disabled={status === "sending"} className="cx-btn cx-btn-primary justify-self-start disabled:cursor-not-allowed disabled:opacity-60">{status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : null}{status === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
