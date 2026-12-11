"use client";
import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { RefreshCw, Sparkles } from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

type Summary = {
  total_events: number;
  signups: number;
  top_pages: unknown[];
  suspicious_ips: number;
};

export default function InsightsPage() {
  const [insights, setInsights] = useState<string>("");
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(false);
  const [generatedAt, setGeneratedAt] = useState<Date | null>(null);
  const [error, setError] = useState<string>("");

  async function fetchInsights() {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${API_URL}/insights/`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setInsights(res.data.insights);
      setSummary(res.data.data_summary);
      setGeneratedAt(new Date());
    } catch {
      setError("Analysis failed. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold md:text-5xl">
            Written analysis
          </h1>
          <p className="mt-3 max-w-xl text-lg text-text-secondary">
            Behavix sends your workspace stats to Groq llama-3.3-70b-versatile
            and shows the short brief it writes. Runs only when you click Generate.
          </p>
        </div>
        <button
          onClick={fetchInsights}
          disabled={loading}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <RefreshCw size={15} strokeWidth={2.25} className="animate-spin" />
              Analyzing…
            </>
          ) : (
            <><Sparkles size={15} strokeWidth={2.25} />Generate</>
          )}
        </button>
      </div>

      {summary && (
        <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          <SummaryCell label="Total events" value={summary.total_events} />
          <SummaryCell label="Sign-ups" value={summary.signups} />
          <SummaryCell label="Top pages" value={summary.top_pages.length} />
          <SummaryCell label="Suspicious IPs" value={summary.suspicious_ips} />
        </section>
      )}

      <section className={summary ? "mt-4" : "mt-10"}>
        {error && (
          <p className="mb-4 text-sm text-signal-negative">{error}</p>
        )}
        {insights ? (
          <motion.article
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="panel relative overflow-hidden"
          >
            <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bf5af2] to-transparent" />
            <header className="flex items-center justify-between px-8 pt-6">
              <h2 className="text-2xl font-semibold">Brief</h2>
              <p className="num text-xs text-text-tertiary">
                {generatedAt
                  ? generatedAt.toLocaleString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""}
              </p>
            </header>
            <div className="whitespace-pre-wrap px-8 py-6 text-[17px] leading-[1.6] text-text-primary">
              {insights}
            </div>
            <footer className="border-t border-white/[0.06] px-8 py-4 text-xs text-text-tertiary">
              Written by Groq llama-3.3-70b-versatile from your workspace data only.
              Check the numbers before acting on it.
            </footer>
          </motion.article>
        ) : !loading && (
          <div className="panel relative overflow-hidden px-6 py-24 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
              style={{ background: "radial-gradient(closest-side, rgba(191,90,242,0.28), rgba(41,151,255,0.18), transparent)" }}
            />
            <Sparkles size={28} strokeWidth={1.75} className="relative mx-auto text-[#dabaff]" />
            <h3 className="relative mt-5 text-2xl font-semibold text-text-primary">
              No brief generated yet
            </h3>
            <p className="relative mx-auto mt-3 max-w-md text-base text-text-secondary">
              Press Generate to get a written summary of what the numbers show:
              top pages, sign-ups and suspicious IPs.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function SummaryCell({ label, value }: { label: string; value: number }) {
  return (
    <div className="panel px-6 py-5">
      <p className="text-sm text-text-secondary">{label}</p>
      <p className="tabular mt-2 font-display text-4xl font-semibold text-text-primary">
        {value.toLocaleString()}
      </p>
    </div>
  );
}
