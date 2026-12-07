"use client";

import { AlertTriangle, CheckCircle2, FileUp, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { getButtonClasses } from "@/components/ui/Button";

export interface OpenCareerOption {
  id: string;
  title: string;
  opportunity_type: string;
}

export function CareerApplicationForm({
  careers,
}: {
  careers: OpenCareerOption[];
}) {
  const [careerId, setCareerId] = useState(careers[0]?.id ?? "");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [websiteTrap, setWebsiteTrap] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resultMessage, setResultMessage] = useState<string | null>(null);

  if (careers.length === 0) {
    return null;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setResultMessage(null);

    try {
      const formData = new FormData();
      formData.append("careerId", careerId);
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("portfolioUrl", portfolioUrl);
      formData.append("coverNote", coverNote);
      formData.append("websiteTrap", websiteTrap);
      if (cvFile) {
        formData.append("cv", cvFile);
      }

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !payload.ok) {
        setErrorMessage(
          payload.error || "Unable to submit your application. Please review your details."
        );
        return;
      }

      setResultMessage(
        payload.message || "Your application has been submitted successfully."
      );
      setFullName("");
      setEmail("");
      setPhone("");
      setPortfolioUrl("");
      setCoverNote("");
      setCvFile(null);
    } catch {
      setErrorMessage("A network error occurred while submitting your application.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-of-navy/10 bg-white p-7 sm:p-8 shadow-sm"
    >
      <div>
        <h3 className="font-display text-xl font-bold text-of-navy">
          Submit Role Application
        </h3>
        <p className="mt-1 text-xs text-of-navy/75">
          Accepted CV formats: PDF, DOC, DOCX (max 10 MB). Stored securely in a
          private HR-only storage bucket.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="websiteTrap"
          tabIndex={-1}
          autoComplete="off"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="careerId"
            className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
          >
            Position
          </label>
          <select
            id="careerId"
            value={careerId}
            onChange={(e) => setCareerId(e.target.value)}
            required
            className="mt-1.5 h-11 w-full rounded-lg border border-of-navy/20 bg-of-light/40 px-3 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
          >
            {careers.map((job) => (
              <option key={job.id} value={job.id}>
                {job.title} ({job.opportunity_type.replace("_", " ")})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="appFullName"
            className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
          >
            Full Name
          </label>
          <input
            id="appFullName"
            type="text"
            required
            minLength={2}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-lg border border-of-navy/20 bg-of-light/40 px-3 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="appEmail"
            className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
          >
            Email
          </label>
          <input
            id="appEmail"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-lg border border-of-navy/20 bg-of-light/40 px-3 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="appPhone"
            className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
          >
            Phone (Optional)
          </label>
          <input
            id="appPhone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-lg border border-of-navy/20 bg-of-light/40 px-3 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="appPortfolio"
            className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
          >
            Portfolio / GitHub URL
          </label>
          <input
            id="appPortfolio"
            type="url"
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            placeholder="https://..."
            className="mt-1.5 h-11 w-full rounded-lg border border-of-navy/20 bg-of-light/40 px-3 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="appCv"
          className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
        >
          CV / Resume Document (PDF or DOCX)
        </label>
        <label
          htmlFor="appCv"
          className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-of-navy/25 bg-of-light/60 px-4 py-3 text-sm text-of-navy hover:border-of-blue"
        >
          <FileUp className="h-4 w-4 text-of-blue shrink-0" aria-hidden="true" />
          <span className="truncate">
            {cvFile ? `${cvFile.name} (${Math.round(cvFile.size / 1024)} KB)` : "Choose CV file (max 10 MB)"}
          </span>
          <input
            id="appCv"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(e) => setCvFile(e.target.files?.[0] ?? null)}
            className="sr-only"
          />
        </label>
      </div>

      <div>
        <label
          htmlFor="appCoverNote"
          className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
        >
          Cover Note
        </label>
        <textarea
          id="appCoverNote"
          rows={4}
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
          placeholder="Briefly describe your background and motivation..."
          className="mt-1.5 w-full rounded-lg border border-of-navy/20 bg-of-light/40 p-3 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
        />
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      {resultMessage ? (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-of-green/30 bg-of-green/10 p-3.5 text-sm text-of-navy"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-of-green" aria-hidden="true" />
          <span>{resultMessage}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className={getButtonClasses({ variant: "primary", size: "md" })}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting Application...
          </>
        ) : (
          <>
            Submit Application
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
