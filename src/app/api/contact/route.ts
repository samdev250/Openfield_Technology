import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { InquiryCategory } from "@/types/domain";

const VALID_CATEGORIES = new Set<InquiryCategory>([
  "general",
  "project",
  "consultation",
  "partnership",
  "enterprise_solution",
  "training",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight in-memory rate limit per IP (defense-in-depth alongside edge rules)
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 6;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many submissions in a short period. Please wait a minute and try again.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot check: quietly reject bots without leaking detection logic
  if (cleanText(body.websiteTrap, 200).length > 0) {
    return NextResponse.json({
      ok: true,
      persisted: false,
      message: "Inquiry received.",
    });
  }

  const fullName = cleanText(body.fullName, 120);
  const email = cleanText(body.email, 160).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const organization = cleanText(body.organization, 160);
  const inquiryCategory = cleanText(body.inquiryCategory, 40) as InquiryCategory;
  const interestedService = cleanText(body.interestedService, 100);
  const description = cleanText(body.description, 4000);
  const budgetRange = cleanText(body.budgetRange, 100);
  const timeline = cleanText(body.timeline, 100);

  if (fullName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please provide your full name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!VALID_CATEGORIES.has(inquiryCategory)) {
    return NextResponse.json(
      { ok: false, error: "Invalid inquiry category selected." },
      { status: 400 }
    );
  }

  if (description.length < 15) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please include at least 15 characters describing your inquiry.",
      },
      { status: 400 }
    );
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({
      ok: true,
      persisted: false,
      message:
        "Your inquiry passed validation. Live database persistence activates in Phase 5 once Supabase project credentials are configured in `.env.local`.",
    });
  }

  const basePayload = {
    full_name: fullName,
    email,
    organization: organization || null,
    inquiry_category: inquiryCategory,
    interested_service: interestedService || null,
    description,
    budget_range: budgetRange || null,
    timeline: timeline || null,
  };

  const payload = (phone ? { ...basePayload, phone } : basePayload) as typeof basePayload;
  let { error } = await adminClient.from("contact_inquiries").insert(payload as never);

  if (error && phone) {
    const retry = await adminClient.from("contact_inquiries").insert(basePayload as never);
    error = retry.error;
  }

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        error: "We could not store your inquiry right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    persisted: true,
    message:
      "Thank you. Your inquiry has been securely recorded and routed to the Open Field Technologies team.",
  });
}
