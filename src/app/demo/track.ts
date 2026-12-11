const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export type TrackedEvent = {
  event_type: "page_visit" | "button_click" | "feature_usage" | "signup";
  page_url?: string;
  button_id?: string;
  feature_name?: string;
};

export type LogEntry = TrackedEvent & { status: number | "error"; at: number };

let keyPromise: Promise<string> | null = null;

// The demo workspace's API key is public on purpose: it can only send events.
function demoKey(): Promise<string> {
  keyPromise ??= fetch(`${API_URL}/demo/key`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => d.api_key as string)
    .catch((e) => {
      keyPromise = null; // retry on the next event
      throw e;
    });
  return keyPromise;
}

function visitorId(): string {
  let id = localStorage.getItem("demo_visitor");
  if (!id) {
    id = "web_" + crypto.randomUUID().slice(0, 8);
    localStorage.setItem("demo_visitor", id);
  }
  return id;
}

const listeners = new Set<(e: LogEntry) => void>();
export function onTracked(fn: (e: LogEntry) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

// This is the whole integration a real site would need: one POST per event.
export async function track(event: TrackedEvent) {
  let status: LogEntry["status"] = "error";
  try {
    const res = await fetch(`${API_URL}/events`, {
      method: "POST",
      headers: { "X-API-Key": await demoKey(), "Content-Type": "application/json" },
      body: JSON.stringify({ ...event, user_id: visitorId(), metadata: { source: "demo-shop" } }),
    });
    status = res.status;
  } catch {
    /* shown in the log as an error */
  }
  listeners.forEach((fn) => fn({ ...event, status, at: Date.now() }));
}

export async function openDemoDashboard() {
  const res = await fetch(`${API_URL}/demo/session`, { method: "POST" });
  if (!res.ok) throw new Error(String(res.status));
  const { access_token } = await res.json();
  localStorage.setItem("token", access_token);
  localStorage.setItem("demo", "1");
}
