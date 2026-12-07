import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const MAX_CV_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid multipart form submission." },
      { status: 400 }
    );
  }

  const websiteTrap = String(formData.get("websiteTrap") ?? "").trim();
  if (websiteTrap.length > 0) {
    return NextResponse.json({ ok: true, message: "Application received." });
  }

  const careerId = String(formData.get("careerId") ?? "").trim();
  const fullName = String(formData.get("fullName") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().toLowerCase().slice(0, 160);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 40);
  const portfolioUrl = String(formData.get("portfolioUrl") ?? "").trim().slice(0, 300);
  const coverNote = String(formData.get("coverNote") ?? "").trim().slice(0, 4000);
  const cvEntry = formData.get("cv");

  if (!careerId || fullName.length < 2 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please select a role and provide a valid name and email." },
      { status: 400 }
    );
  }

  let validatedFile: File | null = null;
  if (cvEntry instanceof File && cvEntry.size > 0) {
    if (cvEntry.size > MAX_CV_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, error: "CV file exceeds the 10 MB size limit." },
        { status: 400 }
      );
    }
    if (!ALLOWED_MIME_TYPES.has(cvEntry.type)) {
      return NextResponse.json(
        { ok: false, error: "Only PDF, DOC, or DOCX files are accepted." },
        { status: 400 }
      );
    }
    validatedFile = cvEntry;
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({
      ok: true,
      persisted: false,
      message:
        "Application validated. Live CV storage & submission activates in Phase 5 once Supabase credentials are configured.",
    });
  }

  let cvDocumentId: string | null = null;
  if (validatedFile) {
    const safeExt =
      validatedFile.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "pdf";
    const storagePath = `applications/${careerId}/${crypto.randomUUID()}.${safeExt}`;
    const fileBuffer = Buffer.from(await validatedFile.arrayBuffer());

    const { error: uploadError } = await adminClient.storage
      .from("career-applications")
      .upload(storagePath, fileBuffer, {
        contentType: validatedFile.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { ok: false, error: "Failed to upload CV document securely." },
        { status: 500 }
      );
    }

    const { data: docRow, error: docError } = await adminClient
      .from("uploaded_documents")
      .insert({
        bucket_id: "career-applications",
        storage_path: storagePath,
        original_filename: validatedFile.name.slice(0, 200),
        mime_type: validatedFile.type,
        file_size_bytes: validatedFile.size,
      })
      .select("id")
      .single();

    if (docError || !docRow) {
      return NextResponse.json(
        { ok: false, error: "Failed to register uploaded document metadata." },
        { status: 500 }
      );
    }
    cvDocumentId = docRow.id;
  }

  const { error: appError } = await adminClient.from("job_applications").insert({
    career_id: careerId,
    full_name: fullName,
    email,
    phone: phone || null,
    portfolio_url: portfolioUrl || null,
    cover_note: coverNote || null,
    cv_document_id: cvDocumentId,
  });

  if (appError) {
    return NextResponse.json(
      { ok: false, error: "Could not save your job application. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    persisted: true,
    message:
      "Thank you. Your application and CV have been securely submitted to our HR team.",
  });
}
