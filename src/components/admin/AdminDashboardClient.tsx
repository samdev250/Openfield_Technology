"use client";

import {
  AlertTriangle,
  Briefcase,
  FileText,
  FolderGit2,
  Inbox,
  Layers,
  Loader2,
  LogOut,
  Megaphone,
  Plus,
  Settings,
  Shield,
  Trash2,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState, type FormEvent } from "react";
import { getButtonClasses } from "@/components/ui/Button";
import type { AdminResource, AppRole } from "@/lib/auth/admin";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

interface AdminDashboardClientProps {
  userEmail: string;
  fullName: string | null;
  roles: AppRole[];
  allowedResources: AdminResource[];
}

interface GenericRecord {
  id?: string;
  key?: string;
  [k: string]: unknown;
}

const TAB_CONFIG: {
  id: AdminResource;
  label: string;
  icon: typeof Inbox;
}[] = [
  { id: "overview", label: "Overview", icon: Shield },
  { id: "inquiries", label: "Inquiries", icon: Inbox },
  { id: "products", label: "Products", icon: Layers },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "articles", label: "Insights", icon: FileText },
  { id: "careers", label: "Careers", icon: Briefcase },
  { id: "applications", label: "Applications", icon: Users },
  { id: "announcements", label: "Announcements", icon: Megaphone },
  { id: "settings", label: "Settings", icon: Settings },
];

export function AdminDashboardClient({
  userEmail,
  fullName,
  roles,
  allowedResources,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const visibleTabs = TAB_CONFIG.filter((t) => allowedResources.includes(t.id));
  const [activeTab, setActiveTab] = useState<AdminResource>("overview");
  const [items, setItems] = useState<GenericRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Quick-create form state
  const [titleInput, setTitleInput] = useState("");
  const [summaryInput, setSummaryInput] = useState("");
  const [extraInput, setExtraInput] = useState("");
  const [publishNow, setPublishNow] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadResource = useCallback(async (resource: AdminResource) => {
    if (resource === "overview") return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/${resource}`);
      const payload = (await res.json()) as {
        ok?: boolean;
        items?: GenericRecord[];
        error?: string;
      };
      if (!res.ok || !payload.ok) {
        setError(payload.error || "Unable to fetch records.");
        setItems([]);
      } else {
        setItems(payload.items ?? []);
      }
    } catch {
      setError("Network error while loading records.");
    } finally {
      setLoading(false);
    }
  }, []);

  async function handleTabSelect(tabId: AdminResource) {
    setActiveTab(tabId);
    if (tabId !== "overview") {
      await loadResource(tabId);
    }
  }

  async function handleSignOut() {
    const supabase = createSupabaseBrowserClient();
    await supabase?.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    if (activeTab === "overview" || activeTab === "inquiries" || activeTab === "applications") {
      return;
    }

    setSaving(true);
    setError(null);

    let payload: Record<string, unknown> = {};
    if (activeTab === "products") {
      payload = {
        name: titleInput,
        short_description: summaryInput,
        status: extraInput || "concept",
        published: publishNow,
      };
    } else if (activeTab === "projects") {
      payload = {
        title: titleInput,
        summary: summaryInput,
        division_slug: extraInput || "software-engineering",
        published: publishNow,
      };
    } else if (activeTab === "articles") {
      payload = {
        title: titleInput,
        excerpt: summaryInput,
        content: extraInput || summaryInput,
        published: publishNow,
      };
    } else if (activeTab === "careers") {
      payload = {
        title: titleInput,
        summary: summaryInput,
        opportunity_type: extraInput || "full_time",
        published: publishNow,
      };
    } else if (activeTab === "announcements") {
      payload = {
        title: titleInput,
        message: summaryInput,
        is_active: publishNow,
      };
    } else if (activeTab === "settings") {
      payload = {
        key: titleInput,
        value: { value: summaryInput },
        is_public: publishNow,
      };
    }

    try {
      const res = await fetch(`/api/admin/${activeTab}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Failed to create item.");
      } else {
        setTitleInput("");
        setSummaryInput("");
        setExtraInput("");
        setPublishNow(false);
        await loadResource(activeTab);
      }
    } catch {
      setError("Network error while saving record.");
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(row: GenericRecord) {
    if (!row.id) return;
    const field =
      activeTab === "announcements"
        ? { is_active: !row.is_active }
        : { published: !row.published };

    const res = await fetch(`/api/admin/${activeTab}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, ...field }),
    });
    if (res.ok) {
      await loadResource(activeTab);
    }
  }

  async function handleDelete(row: GenericRecord) {
    const idOrKey = String(row.id ?? row.key ?? "");
    if (!idOrKey) return;
    const res = await fetch(
      `/api/admin/${activeTab}?id=${encodeURIComponent(idOrKey)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      await loadResource(activeTab);
    }
  }

  const supportsCreation =
    activeTab !== "overview" &&
    activeTab !== "inquiries" &&
    activeTab !== "applications";

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-of-navy/10 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-of-green">
            Authorized Session · {roles.join(", ")}
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-of-navy">
            {fullName || userEmail}
          </h2>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className={getButtonClasses({ variant: "outline-dark", size: "sm" })}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign Out
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {visibleTabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => void handleTabSelect(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === id
                ? "bg-of-navy text-white"
                : "border border-of-navy/10 bg-white text-of-navy hover:bg-of-light"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      {activeTab === "overview" ? (
        <div className="rounded-2xl border border-of-navy/10 bg-white p-7">
          <h3 className="font-display text-lg font-bold text-of-navy">
            Role-Gated Administration Console
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-of-navy/75">
            Select a module above to manage inquiries, proprietary products,
            portfolio case studies, insights articles, career postings, job
            applications, announcements, or website settings. Every operation
            is enforced server-side against your assigned RBAC roles.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {supportsCreation ? (
            <form
              onSubmit={handleCreate}
              className="rounded-2xl border border-of-navy/10 bg-white p-6 space-y-4"
            >
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-of-navy">
                <Plus className="h-4 w-4 text-of-blue" aria-hidden="true" />
                Add New {activeTab.slice(0, -1)}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  placeholder={activeTab === "settings" ? "Setting key" : "Title / Name"}
                  className="h-10 rounded-lg border border-of-navy/20 px-3 text-sm"
                />
                <input
                  type="text"
                  value={extraInput}
                  onChange={(e) => setExtraInput(e.target.value)}
                  placeholder={
                    activeTab === "products"
                      ? "Status (concept, in_development, available)"
                      : activeTab === "projects"
                        ? "Division slug (e.g. software-engineering)"
                        : activeTab === "careers"
                          ? "Type (full_time, internship, graduate)"
                          : "Optional details / body"
                  }
                  className="h-10 rounded-lg border border-of-navy/20 px-3 text-sm"
                />
              </div>
              <textarea
                rows={2}
                required
                value={summaryInput}
                onChange={(e) => setSummaryInput(e.target.value)}
                placeholder="Summary / Description / Value"
                className="w-full rounded-lg border border-of-navy/20 p-3 text-sm"
              />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <label className="inline-flex items-center gap-2 text-xs font-medium text-of-navy">
                  <input
                    type="checkbox"
                    checked={publishNow}
                    onChange={(e) => setPublishNow(e.target.checked)}
                  />
                  Publish / Activate immediately
                </label>
                <button
                  type="submit"
                  disabled={saving}
                  className={getButtonClasses({ variant: "primary", size: "sm" })}
                >
                  {saving ? "Saving..." : "Save Record"}
                </button>
              </div>
            </form>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          ) : null}

          <div className="rounded-2xl border border-of-navy/10 bg-white p-6">
            {loading ? (
              <div className="flex items-center gap-2 py-8 text-sm text-of-navy/60">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Loading {activeTab}...
              </div>
            ) : items.length === 0 ? (
              <p className="py-8 text-center text-sm text-of-navy/60">
                No records found in {activeTab}.
              </p>
            ) : (
              <div className="divide-y divide-of-navy/10">
                {items.map((row, index) => {
                  const label = String(
                    row.title ??
                      row.name ??
                      row.full_name ??
                      row.key ??
                      row.id ??
                      index
                  );
                  const subtitle = String(
                    row.short_description ??
                      row.summary ??
                      row.excerpt ??
                      row.email ??
                      row.message ??
                      ""
                  );
                  const isPublished = Boolean(row.published ?? row.is_active);
                  return (
                    <div
                      key={String(row.id ?? row.key ?? index)}
                      className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-sm text-of-navy">
                          {label}
                        </p>
                        {subtitle ? (
                          <p className="mt-0.5 line-clamp-1 text-xs text-of-navy/75">
                            {subtitle}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {"published" in row || "is_active" in row ? (
                          <button
                            type="button"
                            onClick={() => handleTogglePublish(row)}
                            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                              isPublished
                                ? "bg-of-green/15 text-of-green"
                                : "bg-of-light text-of-navy/75"
                            }`}
                          >
                            {isPublished ? "Published" : "Draft"}
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => handleDelete(row)}
                          aria-label={`Delete ${label}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-red-200 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
