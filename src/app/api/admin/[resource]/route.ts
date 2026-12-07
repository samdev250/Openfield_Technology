import { NextResponse } from "next/server";
import {
  canAccessResource,
  getAdminSessionContext,
  type AdminResource,
} from "@/lib/auth/admin";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const RESOURCE_TABLE: Record<Exclude<AdminResource, "overview">, string> = {
  inquiries: "contact_inquiries",
  products: "products",
  projects: "projects",
  articles: "articles",
  careers: "careers",
  applications: "job_applications",
  announcements: "announcements",
  roles: "user_roles",
  settings: "website_settings",
};

function isValidResource(value: string): value is Exclude<AdminResource, "overview"> {
  return value in RESOURCE_TABLE;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

async function authorize(resourceParam: string) {
  if (!isSupabaseConfigured()) {
    return {
      error: NextResponse.json(
        { ok: false, error: "Supabase is not configured yet." },
        { status: 503 }
      ),
    };
  }

  if (!isValidResource(resourceParam)) {
    return {
      error: NextResponse.json(
        { ok: false, error: "Unknown admin resource." },
        { status: 404 }
      ),
    };
  }

  const session = await getAdminSessionContext();
  if (!session) {
    return {
      error: NextResponse.json(
        { ok: false, error: "Unauthorized. Admin authentication required." },
        { status: 401 }
      ),
    };
  }

  if (!canAccessResource(session.roles, resourceParam)) {
    return {
      error: NextResponse.json(
        { ok: false, error: "Forbidden. Insufficient role permissions." },
        { status: 403 }
      ),
    };
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return {
      error: NextResponse.json(
        {
          ok: false,
          error: "Server-side SUPABASE_SERVICE_ROLE_KEY is missing.",
        },
        { status: 503 }
      ),
    };
  }

  return { resource: resourceParam, session, adminClient };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource: resourceParam } = await params;
  const auth = await authorize(resourceParam);
  if ("error" in auth) return auth.error;

  const table = RESOURCE_TABLE[auth.resource];
  const orderColumn = auth.resource === "settings" ? "key" : "created_at";

  const { data, error } = await auth.adminClient
    .from(table)
    .select("*")
    .order(orderColumn, { ascending: auth.resource === "settings" })
    .limit(100);

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to load records." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, items: data ?? [] });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource: resourceParam } = await params;
  const auth = await authorize(resourceParam);
  if ("error" in auth) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  let insertPayload: Record<string, unknown> | null = null;

  switch (auth.resource) {
    case "products": {
      const name = String(body.name ?? "").trim();
      const shortDescription = String(body.short_description ?? "").trim();
      if (name.length < 2 || shortDescription.length < 5) {
        return NextResponse.json(
          { ok: false, error: "Product name and short description are required." },
          { status: 400 }
        );
      }
      insertPayload = {
        name,
        slug: slugify(String(body.slug ?? name)),
        short_description: shortDescription,
        full_description: body.full_description ? String(body.full_description) : null,
        status: String(body.status ?? "concept"),
        published: Boolean(body.published),
        is_featured: Boolean(body.is_featured),
        features: Array.isArray(body.features) ? body.features : [],
      };
      break;
    }
    case "projects": {
      const title = String(body.title ?? "").trim();
      const summary = String(body.summary ?? "").trim();
      const divisionSlug = String(body.division_slug ?? "software-engineering").trim();
      if (title.length < 2 || summary.length < 5) {
        return NextResponse.json(
          { ok: false, error: "Project title and summary are required." },
          { status: 400 }
        );
      }
      insertPayload = {
        title,
        slug: slugify(String(body.slug ?? title)),
        summary,
        division_slug: divisionSlug,
        status: String(body.status ?? "completed"),
        published: Boolean(body.published),
        is_featured: Boolean(body.is_featured),
        technologies: Array.isArray(body.technologies) ? body.technologies : [],
        verified_outcomes: Array.isArray(body.verified_outcomes)
          ? body.verified_outcomes
          : [],
      };
      break;
    }
    case "articles": {
      const title = String(body.title ?? "").trim();
      const excerpt = String(body.excerpt ?? "").trim();
      const content = String(body.content ?? "").trim();
      if (title.length < 3 || excerpt.length < 10 || content.length < 20) {
        return NextResponse.json(
          { ok: false, error: "Article title, excerpt, and content are required." },
          { status: 400 }
        );
      }
      const published = Boolean(body.published);
      insertPayload = {
        title,
        slug: slugify(String(body.slug ?? title)),
        excerpt,
        content,
        author_id: auth.session.userId,
        author_display_name:
          String(body.author_display_name ?? auth.session.fullName ?? "Open Field Team"),
        reading_time_minutes: Number(body.reading_time_minutes ?? 3) || 3,
        published,
        published_at: published ? new Date().toISOString() : null,
      };
      break;
    }
    case "careers": {
      const title = String(body.title ?? "").trim();
      const summary = String(body.summary ?? "").trim();
      if (title.length < 2 || summary.length < 10) {
        return NextResponse.json(
          { ok: false, error: "Role title and summary are required." },
          { status: 400 }
        );
      }
      insertPayload = {
        title,
        slug: slugify(String(body.slug ?? title)),
        opportunity_type: String(body.opportunity_type ?? "full_time"),
        location: String(body.location ?? "Rwanda / Hybrid"),
        summary,
        is_open: Boolean(body.is_open ?? true),
        published: Boolean(body.published),
      };
      break;
    }
    case "announcements": {
      const title = String(body.title ?? "").trim();
      const message = String(body.message ?? "").trim();
      if (title.length < 2 || message.length < 5) {
        return NextResponse.json(
          { ok: false, error: "Announcement title and message are required." },
          { status: 400 }
        );
      }
      insertPayload = {
        title,
        message,
        is_active: Boolean(body.is_active),
        cta_label: body.cta_label ? String(body.cta_label) : null,
        cta_href: body.cta_href ? String(body.cta_href) : null,
      };
      break;
    }
    case "settings": {
      const key = String(body.key ?? "").trim();
      if (!key) {
        return NextResponse.json(
          { ok: false, error: "Setting key is required." },
          { status: 400 }
        );
      }
      const { data, error } = await auth.adminClient
        .from("website_settings")
        .upsert({
          key,
          value: body.value ?? {},
          is_public: Boolean(body.is_public),
          updated_by: auth.session.userId,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json(
          { ok: false, error: "Failed to save website setting." },
          { status: 500 }
        );
      }
      return NextResponse.json({ ok: true, item: data }, { status: 201 });
    }
    default:
      return NextResponse.json(
        { ok: false, error: "Creation not supported on this resource." },
        { status: 405 }
      );
  }

  const table = RESOURCE_TABLE[auth.resource];
  const { data, error } = await auth.adminClient
    .from(table)
    .insert(insertPayload)
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to create record." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, item: data }, { status: 201 });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource: resourceParam } = await params;
  const auth = await authorize(resourceParam);
  if ("error" in auth) return auth.error;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const id = String(body.id ?? "").trim();
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Record id is required." },
      { status: 400 }
    );
  }

  const updateFields: Record<string, unknown> = {};
  if (typeof body.status === "string") updateFields.status = body.status;
  if (typeof body.published === "boolean") updateFields.published = body.published;
  if (typeof body.is_open === "boolean") updateFields.is_open = body.is_open;
  if (typeof body.is_active === "boolean") updateFields.is_active = body.is_active;
  if (typeof body.internal_notes === "string")
    updateFields.internal_notes = body.internal_notes;

  if (Object.keys(updateFields).length === 0) {
    return NextResponse.json(
      { ok: false, error: "No valid update fields supplied." },
      { status: 400 }
    );
  }

  const table = RESOURCE_TABLE[auth.resource];
  const { data, error } = await auth.adminClient
    .from(table)
    .update(updateFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to update record." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, item: data });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ resource: string }> }
) {
  const { resource: resourceParam } = await params;
  const auth = await authorize(resourceParam);
  if ("error" in auth) return auth.error;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();

  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Query parameter `id` is required." },
      { status: 400 }
    );
  }

  const table = RESOURCE_TABLE[auth.resource];
  const keyColumn = auth.resource === "settings" ? "key" : "id";
  const { error } = await auth.adminClient.from(table).delete().eq(keyColumn, id);

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to delete record." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
