"use client";
import { useEffect, useMemo, useState } from "react";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import axios from "axios";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, Copy, Check, RefreshCw } from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

type Overview = {
  total_events?: number;
  page_visits?: number;
  signups?: number;
  active_users?: number;
};
type Trend = { date: string; count: number };
type PageRow = { page_url: string; visits: number };
type ButtonRow = { button_id: string; clicks: number };
type FeatureRow = { feature_name: string; usage_count: number };
type IpRow = { ip_address: string; signup_count: number };
type EventRow = {
  event_type: string;
  page_url?: string;
  button_id?: string;
  feature_name?: string;
  timestamp: string;
};
type Company = { name?: string; api_key?: string };

export default function Dashboard() {
  const [overview, setOverview] = useState<Overview | null>(null);
  const [trends, setTrends] = useState<Trend[]>([]);
  const [pages, setPages] = useState<PageRow[]>([]);
  const [buttons, setButtons] = useState<ButtonRow[]>([]);
  const [features, setFeatures] = useState<FeatureRow[]>([]);
  const [suspiciousIps, setSuspiciousIps] = useState<IpRow[]>([]);
  const [events, setEvents] = useState<EventRow[]>([]);
  const [company, setCompany] = useState<Company | null>(null);
  const [isDemo] = useState(() => typeof window !== "undefined" && localStorage.getItem("demo") === "1");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  function authHeaders() {
    return { Authorization: `Bearer ${localStorage.getItem("token")}` };
  }

  async function fetchAll() {
    setLoading(true);
    try {
      const [o, t, p, b, f, i, e, c] = await Promise.all([
        axios.get<Overview>(`${API_URL}/analytics/overview`, { headers: authHeaders() }),
        axios.get<Trend[]>(`${API_URL}/analytics/trends`, { headers: authHeaders() }),
        axios.get<PageRow[]>(`${API_URL}/analytics/pages`, { headers: authHeaders() }),
        axios.get<ButtonRow[]>(`${API_URL}/analytics/buttons`, { headers: authHeaders() }),
        axios.get<FeatureRow[]>(`${API_URL}/analytics/features`, { headers: authHeaders() }),
        axios.get<IpRow[]>(`${API_URL}/analytics/suspicious-ips`, { headers: authHeaders() }),
        axios.get<EventRow[]>(`${API_URL}/events`, { headers: authHeaders(), params: { limit: 10 } }),
        axios.get<Company>(`${API_URL}/company/me`, { headers: authHeaders() }),
      ]);
      setOverview(o.data);
      setTrends(t.data);
      setPages(p.data);
      setButtons(b.data);
      setFeatures(f.data);
      setSuspiciousIps(i.data);
      setEvents(e.data);
      setCompany(c.data);
    } catch (err) {
      const anyErr = err as { response?: { status?: number } };
      if (anyErr.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function copyKey() {
    if (!company?.api_key) return;
    await navigator.clipboard.writeText(company.api_key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const stats = useMemo(
    () => [
      { label: "Total events", value: overview?.total_events ?? 0 },
      { label: "Page visits", value: overview?.page_visits ?? 0 },
      { label: "Sign-ups", value: overview?.signups ?? 0 },
      { label: "Active users", value: overview?.active_users ?? 0 },
    ],
    [overview],
  );

  if (loading && !overview) {
    return <SkeletonScreen />;
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
      {isDemo && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent-link/30 bg-accent-link/10 px-5 py-3 text-sm text-text-primary">
          <span>
            Demo workspace. Background traffic is simulated every hour; your clicks in the demo shop
            are real. Press Refresh to see them.
          </span>
          <Link href="/demo" className="text-accent-link hover:underline">
            Back to the demo shop
          </Link>
        </div>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold md:text-5xl">
            {company?.name || "Overview"}
          </h1>
          <p className="mt-2 text-lg text-text-secondary">
            Last 30 days of activity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ApiKeyChip
            apiKey={company?.api_key}
            copied={copied}
            onCopy={copyKey}
          />
          <button
            onClick={fetchAll}
            className="btn-ghost"
            disabled={loading}
          >
            <RefreshCw
              size={13}
              strokeWidth={2.25}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <StatCell key={s.label} label={s.label} value={s.value} index={i} />
        ))}
      </section>

      <section className="panel mt-4">
        <div className="flex items-center justify-between px-6 pt-5">
          <h2 className="text-xl font-semibold">Events per day</h2>
          <span className="num text-xs text-text-tertiary">30d</span>
        </div>
        <div className="p-3 pt-4">
          {trends.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart
                data={trends}
                margin={{ top: 4, right: 24, left: 0, bottom: 4 }}
              >
                <defs>
                  <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2997ff" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#bf5af2" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#232325" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#A3A3A3", fontFamily: "var(--font-mono)" }}
                  axisLine={false}
                  tickLine={false}
                  dy={6}
                  tickFormatter={(d: string) =>
                    d && d.length >= 10 ? d.slice(5) : d
                  }
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#A3A3A3", fontFamily: "var(--font-mono)" }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <Tooltip
                  cursor={{ stroke: "#424245", strokeDasharray: 2 }}
                  contentStyle={{
                    background: "rgba(29,29,31,0.9)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid #2c2c2e",
                    borderRadius: 12,
                    fontSize: 12,
                    color: "#f5f5f7",
                  }}
                  labelStyle={{ color: "#a1a1a6" }}
                  itemStyle={{ color: "#f5f5f7" }}
                />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#2997ff"
                  strokeWidth={2}
                  fill="url(#trendFill)"
                  dot={false}
                  activeDot={{ r: 4, fill: "#2997ff", stroke: "#000", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <EmptyRow>No events yet. Send one and refresh.</EmptyRow>
          )}
        </div>
      </section>

      <section className="mt-4 grid gap-4 md:grid-cols-3">
        <RankTable
          title="Top pages"
          rows={pages.map((p) => ({ label: p.page_url, value: p.visits }))}
          empty="No page visits yet."
          valueLabel="visits"
        />
        <RankTable
          title="Top buttons"
          rows={buttons.map((b) => ({ label: b.button_id, value: b.clicks }))}
          empty="No clicks yet."
          valueLabel="clicks"
        />
        <RankTable
          title="Feature usage"
          rows={features.map((f) => ({
            label: f.feature_name,
            value: f.usage_count,
          }))}
          empty="No feature use yet."
          valueLabel="uses"
        />
      </section>

      <section className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="panel pb-2">
          <div className="flex items-center justify-between px-6 pb-3 pt-5">
            <div className="flex items-center gap-2">
              <AlertTriangle
                size={14}
                className="text-signal-warning"
                strokeWidth={2.25}
              />
              <h2 className="text-xl font-semibold">Suspicious IPs</h2>
            </div>
            <span className="num text-xs text-text-tertiary">
              {suspiciousIps.length}
            </span>
          </div>
          {suspiciousIps.length > 0 ? (
            <ul>
              {suspiciousIps.map((row, i) => (
                <li
                  key={i}
                  className={
                    "mx-3 flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-white/[0.04] " +
                    (i > 0 ? "border-t border-white/[0.05]" : "")
                  }
                >
                  <span className="num text-text-primary">{row.ip_address}</span>
                  <span className="num text-xs text-signal-negative">
                    {row.signup_count} sign-ups
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyRow>No suspicious activity.</EmptyRow>
          )}
        </div>

        <div className="panel pb-2">
          <div className="flex items-center justify-between px-6 pb-3 pt-5">
            <h2 className="text-xl font-semibold">Recent events</h2>
            <span className="num text-xs text-text-tertiary">
              {events.length}
            </span>
          </div>
          {events.length > 0 ? (
            <ul>
              {events.slice(0, 8).map((e, i) => (
                <li
                  key={i}
                  className={
                    "mx-3 grid grid-cols-[auto,1fr,auto] items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-white/[0.04] " +
                    (i > 0 ? "border-t border-white/[0.05]" : "")
                  }
                >
                  <EventTag type={e.event_type} />
                  <span className="num truncate text-text-secondary">
                    {e.page_url || e.button_id || e.feature_name || "—"}
                  </span>
                  <span className="num text-xs text-text-tertiary">
                    {new Date(e.timestamp).toLocaleTimeString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyRow>No events yet.</EmptyRow>
          )}
        </div>
      </section>
    </div>
  );
}

function ApiKeyChip({
  apiKey,
  copied,
  onCopy,
}: {
  apiKey?: string;
  copied: boolean;
  onCopy: () => void;
}) {
  if (!apiKey) return null;
  const masked =
    apiKey.length > 12
      ? apiKey.slice(0, 6) + "…" + apiKey.slice(-4)
      : apiKey;
  return (
    <button
      onClick={onCopy}
      className="group inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-[9px] text-sm text-text-secondary transition-[border-color,background-color] duration-200 hover:border-text-tertiary hover:bg-white/5"
      title="Copy API key"
    >
      <span className="num text-text-primary">{masked}</span>
      {copied ? (
        <Check size={12} className="text-signal-positive" strokeWidth={2.25} />
      ) : (
        <Copy
          size={12}
          className="text-text-tertiary group-hover:text-text-primary"
          strokeWidth={2.25}
        />
      )}
    </button>
  );
}

function StatCell({
  label,
  value,
  index,
}: {
  label: string;
  value: number;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="panel px-6 py-5"
    >
      <p className="text-sm text-text-secondary">{label}</p>
      <p className="tabular mt-2 font-display text-4xl font-semibold md:text-5xl">
        {value.toLocaleString()}
      </p>
    </motion.div>
  );
}

function RankTable({
  title,
  rows,
  empty,
  valueLabel,
}: {
  title: string;
  rows: { label: string; value: number }[];
  empty: string;
  valueLabel: string;
}) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className="panel pb-2">
      <div className="flex items-center justify-between px-6 pb-3 pt-5">
        <h2 className="text-xl font-semibold">{title}</h2>
        <span className="text-xs text-text-tertiary">{valueLabel}</span>
      </div>
      {rows.length > 0 ? (
        <ul>
          {rows.slice(0, 6).map((r, i) => {
            const pct = (r.value / max) * 100;
            return (
              <li
                key={i}
                className="relative mx-3 overflow-hidden rounded-md px-3 py-2.5 text-sm"
              >
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 rounded-md bg-gradient-to-r from-accent-link/25 to-accent-link/5"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="truncate text-text-primary">
                    {r.label}
                  </span>
                  <span className="num text-xs text-text-secondary">
                    {r.value.toLocaleString()}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyRow>{empty}</EmptyRow>
      )}
    </div>
  );
}

const EVENT_COLORS: Record<string, string> = {
  page_visit: "#2997ff",
  button_click: "#bf5af2",
  feature_usage: "#ff375f",
  signup: "#30d158",
};

function EventTag({ type }: { type: string }) {
  const c = EVENT_COLORS[type] ?? "#86868b";
  return (
    <span
      className="num rounded-full px-2.5 py-0.5 text-2xs"
      style={{ color: c, background: `${c}1f` }}
    >
      {type}
    </span>
  );
}

function EmptyRow({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-6 py-10 text-center text-sm text-text-tertiary">
      {children}
    </p>
  );
}

function SkeletonScreen() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
      <div className="h-10 w-56 animate-pulse rounded-md bg-muted" />
      <div className="mt-3 h-5 w-48 animate-pulse rounded-md bg-muted/60" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="panel px-6 py-5">
            <div className="h-4 w-20 animate-pulse rounded bg-muted" />
            <div className="mt-3 h-10 w-24 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
      <div className="panel mt-4 h-64 animate-pulse" />
    </div>
  );
}
