"use client";

import { AlertTriangle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { InquiryCategory } from "@/types/domain";

const CATEGORY_OPTIONS: { value: InquiryCategory; label: string }[] = [
  { value: "general", label: "General Inquiry" },
  { value: "project", label: "Project Inquiry" },
  { value: "consultation", label: "Consultation" },
  { value: "partnership", label: "Partnership" },
  { value: "enterprise_solution", label: "Enterprise Solution" },
  { value: "training", label: "Training & Education" },
];

const VALID_CATEGORIES = new Set(CATEGORY_OPTIONS.map((c) => c.value));

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category") as InquiryCategory | null;
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryCategory, setInquiryCategory] = useState<InquiryCategory>(
    initialCategoryParam && VALID_CATEGORIES.has(initialCategoryParam) ? initialCategoryParam : "project"
  );
  const [description, setDescription] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resultInfo, setResultInfo] = useState<{ message: string; persisted: boolean } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setResultInfo(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, inquiryCategory, description, websiteTrap }),
      });
      const payload = (await res.json()) as { ok?: boolean; persisted?: boolean; message?: string; error?: string };
      if (!res.ok || !payload.ok) {
        setErrorMessage(payload.error || "Unable to process your enquiry. Please verify your details.");
        return;
      }
      setResultInfo({ message: payload.message || "Your enquiry has been received.", persisted: Boolean(payload.persisted) });
      setFullName(""); setEmail(""); setPhone(""); setDescription("");
    } catch {
      setErrorMessage("A network error occurred while submitting your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "mt-1 h-9 w-full border border-of-navy/15 bg-white px-3 py-1.5 text-sm leading-normal text-of-navy placeholder:text-of-navy/35 focus:border-of-blue focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5 rounded-lg border border-of-navy/10 bg-of-light/20 p-3 sm:p-4" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteTrap">Leave this field blank</label>
        <input id="websiteTrap" name="websiteTrap" type="text" tabIndex={-1} autoComplete="off" value={websiteTrap} onChange={(e) => setWebsiteTrap(e.target.value)} />
      </div>

      <div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-blue">Send an enquiry</p>
        <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-of-navy">How can we help?</h3>
        <p className="mt-1 text-xs leading-relaxed text-of-navy/70">Complete the form and our team will get back to you.</p>
      </div>

      <div>
        <label htmlFor="fullName" className="block text-xs font-semibold text-of-navy">Full name <span className="text-red-600">*</span></label>
        <input id="fullName" name="fullName" type="text" required minLength={2} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className={inputClass} />
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-of-navy">Email address <span className="text-red-600">*</span></label>
          <input id="email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-of-navy">Phone number</label>
          <input id="phone" name="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone number" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="inquiryCategory" className="block text-xs font-semibold text-of-navy">I&apos;m interested in <span className="text-red-600">*</span></label>
        <select id="inquiryCategory" name="inquiryCategory" value={inquiryCategory} onChange={(e) => setInquiryCategory(e.target.value as InquiryCategory)} className={inputClass}>
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="description" className="block text-xs font-semibold text-of-navy">How can we help? <span className="text-red-600">*</span></label>
        <textarea id="description" name="description" required minLength={15} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell us about your project, training needs or enquiry" className="mt-1 w-full border border-of-navy/15 bg-white px-3 py-2 text-sm text-of-navy placeholder:text-of-navy/35 focus:border-of-blue focus:outline-none" />
      </div>

      <p className="text-[11px] leading-relaxed text-of-navy/55">We use your details only to respond to this enquiry.</p>

      {errorMessage ? (
        <div role="alert" className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      {resultInfo ? (
        <div role="status" className={`flex items-start gap-2.5 border p-4 text-sm ${resultInfo.persisted ? "border-of-green/30 bg-of-green/10 text-of-navy" : "border-of-gold/40 bg-of-gold/10 text-of-navy"}`}>
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-of-green" aria-hidden="true" />
          <span>{resultInfo.message}</span>
        </div>
      ) : null}

      <button type="submit" disabled={submitting} className="inline-flex h-9 w-full items-center justify-center gap-2 bg-of-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-of-blue disabled:opacity-60">
        {submitting ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Sending enquiry...</>) : (<>Send enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" /></>)}
      </button>
    </form>
  );
}
