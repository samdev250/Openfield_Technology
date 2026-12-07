"use client";

import { AlertTriangle, Loader2, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { getButtonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured yet. Configure `.env.local` in Phase 5."
      );
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError("Invalid credentials or unauthorized account.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <section className="bg-of-light py-20">
      <Container size="narrow">
        <div className="mx-auto max-w-md rounded-2xl border border-of-navy/10 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-of-navy text-white">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-of-blue">
                Restricted Access
              </p>
              <h1 className="font-display text-xl font-bold text-of-navy">
                Admin Portal Sign In
              </h1>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-of-navy/75">
            Authorized Open Field Technologies personnel only. Public
            registration is disabled by policy.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="adminEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
              >
                Email
              </label>
              <input
                id="adminEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border border-of-navy/20 bg-of-light/40 px-3.5 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="adminPassword"
                className="block text-xs font-semibold uppercase tracking-wider text-of-navy"
              >
                Password
              </label>
              <input
                id="adminPassword"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border border-of-navy/20 bg-of-light/40 px-3.5 text-sm text-of-navy focus:border-of-blue focus:bg-white focus:outline-none"
              />
            </div>

            {error ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className={getButtonClasses({
                variant: "primary",
                size: "md",
                className: "w-full",
              })}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Verifying...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
