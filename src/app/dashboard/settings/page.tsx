"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { Reveal } from "@/components/Motion";
import { Check, Copy, RefreshCw } from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

type Company = {
  name?: string;
  email?: string;
  api_key?: string;
  created_at?: string;
};

export default function SettingsPage() {
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [confirmRegenerate, setConfirmRegenerate] = useState(false);
  const [copied, setCopied] = useState(false);

  function authHeaders() {
    return { Authorization: `Bearer ${localStorage.getItem("token")}` };
  }

  async function fetchCompany() {
    try {
      const res = await axios.get<Company>(`${API_URL}/company/me`, {
        headers: authHeaders(),
      });
      setCompany(res.data);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }

  async function regenerateKey() {
    setRegenerating(true);
    try {
      const res = await axios.post<Company>(
        `${API_URL}/company/regenerate-key`,
        {},
        { headers: authHeaders() },
      );
      setCompany(res.data);
      setConfirmRegenerate(false);
    } catch (err) {
      const status = (err as { response?: { status?: number } }).response?.status;
      alert(status === 403 ? "The demo workspace key can't be changed." : "Could not regenerate the key. Try again.");
    } finally {
      setRegenerating(false);
    }
  }

  async function copyKey() {
    if (!company?.api_key) return;
    await navigator.clipboard.writeText(company.api_key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  useEffect(() => {
    fetchCompany();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-14">
      <div>
        <h1 className="text-4xl font-semibold md:text-5xl">Settings</h1>
      </div>

      <Section title="Company">
        <KV label="Name" value={loading ? "—" : company?.name || "—"} />
        <KV label="Email" value={loading ? "—" : company?.email || "—"} />
        <KV
          label="Member since"
          value={
            loading
              ? "—"
              : company?.created_at
                ? new Date(company.created_at).toLocaleDateString()
                : "—"
          }
        />
      </Section>

      <Section title="API key">
        <p className="text-sm text-text-secondary">
          Send events with this key in the <code className="num text-text-primary">X-API-Key</code> header.
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-black px-4 py-3">
          <p className="num truncate text-xs text-white/90">
            {loading ? "loading…" : company?.api_key || "—"}
          </p>
          <button
            onClick={copyKey}
            disabled={!company?.api_key}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs text-white transition-colors hover:border-white/40 hover:bg-white/5 disabled:opacity-50"
          >
            {copied ? (
              <>
                <Check size={12} strokeWidth={2.25} /> Copied
              </>
            ) : (
              <>
                <Copy size={12} strokeWidth={2.25} /> Copy
              </>
            )}
          </button>
        </div>

        <div className="mt-6 border-t border-white/[0.06] pt-6">
          <p className="text-sm font-medium text-text-primary">
            Regenerate key
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            This invalidates the old key the moment it runs. Any integration
            still using it will start returning 401.
          </p>
          {!confirmRegenerate ? (
            <button
              onClick={() => setConfirmRegenerate(true)}
              className="btn-ghost mt-4"
            >
              Regenerate…
            </button>
          ) : (
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={regenerateKey}
                disabled={regenerating}
                className="inline-flex items-center gap-1.5 rounded-full bg-signal-negative px-4 py-2 text-sm font-medium text-white transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.97] disabled:opacity-60"
              >
                {regenerating && (
                  <RefreshCw
                    size={13}
                    strokeWidth={2.25}
                    className="animate-spin"
                  />
                )}
                Yes, replace the key
              </button>
              <button
                onClick={() => setConfirmRegenerate(false)}
                disabled={regenerating}
                className="rounded-full px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-white/5 hover:text-text-primary"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </Section>

      <Section title="Quick integration">
        <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-black">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 text-xs text-text-tertiary">
            <span className="num">POST /events</span>
            <span className="num">node · browser · any client</span>
          </div>
          <pre className="num overflow-x-auto p-4 text-xs leading-relaxed text-white/90">
{`fetch("${API_URL}/events", {
  method: "POST",
  headers: {
    "X-API-Key": "${company?.api_key || "<your-key>"}",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    event_type: "page_visit",
    page_url: window.location.pathname,
    user_id: "user_123",
  }),
});`}
          </pre>
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="mt-12">
      <section>
      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
      <div className="panel p-6">{children}</div>
      </section>
    </Reveal>
  );
}

function KV({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[120px,1fr] items-center gap-3 py-2 text-sm">
      <span className="text-text-tertiary">{label}</span>
      <span className="text-text-primary">{value}</span>
    </div>
  );
}

