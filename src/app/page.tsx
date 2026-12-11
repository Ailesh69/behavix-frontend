"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Motion";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://behavix-backend.onrender.com";
const REPO = "https://github.com/Ailesh69/behavix";
const ease = [0.16, 1, 0.3, 1] as const;

type Lang = {
  id: string;
  label: string;
  keywords: RegExp;
  code: string;
};

const LANGS: Lang[] = [
  {
    id: "js",
    label: "JavaScript",
    keywords: /\b(?:fetch|method|headers|body|JSON|stringify)\b/,
    code: `fetch("${API_BASE}/events", {
  method: "POST",
  headers: {
    "X-API-Key": "<your-64-char-key>",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    event_type: "page_visit",
    page_url: "/pricing",
    user_id: "u_8421",
  }),
});`,
  },
  {
    id: "py",
    label: "Python",
    keywords: /\b(?:import|requests|post|headers|json)\b/,
    code: `import requests

requests.post(
    "${API_BASE}/events",
    headers={"X-API-Key": "<your-64-char-key>"},
    json={
        "event_type": "page_visit",
        "page_url": "/pricing",
        "user_id": "u_8421",
    },
)`,
  },
  {
    id: "java",
    label: "Java",
    keywords:
      /\b(?:import|HttpClient|HttpRequest|HttpResponse|URI|BodyPublishers|BodyHandlers|newHttpClient|newBuilder|header|POST|send|build|create|ofString)\b/,
    code: `import java.net.URI;
import java.net.http.*;

var body = "{\\"event_type\\":\\"page_visit\\","
         + "\\"page_url\\":\\"/pricing\\","
         + "\\"user_id\\":\\"u_8421\\"}";

HttpClient.newHttpClient().send(
    HttpRequest.newBuilder(URI.create("${API_BASE}/events"))
        .header("X-API-Key", "<your-64-char-key>")
        .header("Content-Type", "application/json")
        .POST(HttpRequest.BodyPublishers.ofString(body))
        .build(),
    HttpResponse.BodyHandlers.ofString()
);`,
  },
  {
    id: "c",
    label: "C",
    keywords:
      /\b(?:include|CURL|curl_easy_init|curl_slist|curl_slist_append|curl_easy_setopt|curl_easy_perform|curl_easy_cleanup|curl_slist_free_all|CURLOPT_URL|CURLOPT_HTTPHEADER|CURLOPT_POSTFIELDS)\b/,
    code: `#include <curl/curl.h>

CURL *c = curl_easy_init();
struct curl_slist *h = NULL;
h = curl_slist_append(h, "X-API-Key: <your-64-char-key>");
h = curl_slist_append(h, "Content-Type: application/json");

curl_easy_setopt(c, CURLOPT_URL, "${API_BASE}/events");
curl_easy_setopt(c, CURLOPT_HTTPHEADER, h);
curl_easy_setopt(c, CURLOPT_POSTFIELDS,
  "{\\"event_type\\":\\"page_visit\\","
  "\\"page_url\\":\\"/pricing\\","
  "\\"user_id\\":\\"u_8421\\"}");

curl_easy_perform(c);
curl_slist_free_all(h);
curl_easy_cleanup(c);`,
  },
];

export default function Landing() {
  return (
    <main className="min-h-screen overflow-x-clip bg-canvas text-text-primary">
      <Nav />
      <Hero />
      <CodeWindow />
      <Bento />
      <DoesNot />
      <CTA />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <header className="glass sticky top-0 z-40 border-b border-white/[0.06]">
      <div className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-6">
        <Logo />
        <nav className="flex items-center gap-6 text-xs text-[#d2d2d7]">
          <Link href="/demo" className="transition-colors hover:text-white">
            Live demo
          </Link>
          <a href={REPO} className="transition-colors hover:text-white">
            GitHub
          </a>
          <Link href="/login" className="transition-colors hover:text-white">
            Log in
          </Link>
          <Link href="/register" className="btn-primary-sm">
            Create account
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const item = (i: number) => ({
    initial: { opacity: 0, y: 28, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay: 0.05 + i * 0.08, ease },
  });
  return (
    <section className="relative px-6 pb-16 pt-24 text-center md:pb-24 md:pt-36">
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease }}
        className="pointer-events-none absolute left-1/2 top-[-40px] -z-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(41,151,255,0.22), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-[1100px]">
        <motion.h1
          {...item(0)}
          className="text-balance text-5xl font-semibold md:text-6xl lg:text-[76px]"
        >
          A minimal event endpoint.{" "}
          <span className="text-sheen block">And a dashboard to read&nbsp;it.</span>
        </motion.h1>
        <motion.p
          {...item(1)}
          className="mx-auto mt-8 max-w-[680px] text-lg text-text-secondary md:text-xl"
        >
          Behavix is a FastAPI service and a Next.js dashboard. You POST four
          kinds of event with an API key. You log in and see the last 30 days.
          You can ask the LLM for a short written analysis of your own data.
        </motion.p>
        <motion.div
          {...item(2)}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          <Link href="/register" className="btn-primary">
            Create a free workspace
          </Link>
          <Link href="/demo" className="link-chevron text-[17px]">
            Try the live demo
            <ChevronRight size={16} strokeWidth={2.25} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Signature moment: the "product shot" tilts up and settles as it scrolls in.
function CodeWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1]);
  const [tab, setTab] = useState<string>("js");
  const active = LANGS.find((l) => l.id === tab) ?? LANGS[0];

  return (
    <section className="px-6 pb-28 md:pb-40" style={{ perspective: 1400 }}>
      <motion.div
        ref={ref}
        style={{ rotateX, scale, opacity, transformOrigin: "50% 100%" }}
        className="mx-auto max-w-[880px]"
      >
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0f] shadow-[0_40px_120px_-30px_rgba(41,151,255,0.35),0_0_0_1px_rgba(255,255,255,0.04)]">
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <div role="tablist" aria-label="Language" className="ml-3 flex gap-0.5">
              {LANGS.map((l) => {
                const on = l.id === tab;
                return (
                  <button
                    key={l.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTab(l.id)}
                    className={
                      "rounded-md px-3 py-1 text-xs transition-colors " +
                      (on
                        ? "bg-white/10 text-white"
                        : "text-text-tertiary hover:text-white")
                    }
                  >
                    {l.label}
                  </button>
                );
              })}
            </div>
            <span className="num ml-auto hidden text-xs text-text-tertiary sm:inline">
              POST /events
            </span>
          </div>
          <pre className="num overflow-x-auto px-6 py-6 text-[13px] leading-[1.75] text-[#d2d2d7] md:px-8 md:text-[15px]">
            <Highlighted code={active.code} keywords={active.keywords} />
          </pre>
        </div>
      </motion.div>
      <Reveal className="mx-auto mt-8 max-w-[880px] text-center">
        <p className="text-sm text-text-tertiary">
          Base URL is the Render deployment. Point{" "}
          <code className="num text-text-secondary">NEXT_PUBLIC_API_URL</code>{" "}
          at your own backend if you self-host.
        </p>
      </Reveal>
    </section>
  );
}

// Minimal syntax colouring: strings, line comments, and a per-language keyword
// set. Enough character for a page figure; not a full parser.
function Highlighted({ code, keywords }: { code: string; keywords: RegExp }) {
  const pattern = new RegExp(
    `("(?:[^"\\\\]|\\\\.)*"|//[^\\n]*|#[^\\n]*|${keywords.source})`,
    "g",
  );
  const parts = code.split(pattern);
  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null;
        if (p.startsWith('"'))
          return (
            <span key={i} className="text-[#ff8170]">
              {p}
            </span>
          );
        if (p.startsWith("//") || p.startsWith("#"))
          return (
            <span key={i} className="text-text-tertiary">
              {p}
            </span>
          );
        if (keywords.test(p))
          return (
            <span key={i} className="text-[#67b7a4]">
              {p}
            </span>
          );
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

const EVENTS = [
  { name: "page_visit", color: "#2997ff" },
  { name: "button_click", color: "#bf5af2" },
  { name: "feature_usage", color: "#ff375f" },
  { name: "signup", color: "#30d158" },
];

function Bento() {
  const tile =
    "group relative h-full overflow-hidden rounded-2xl bg-tile p-8 transition-transform duration-500 ease-out hover:scale-[1.012] md:p-10";
  return (
    <section className="px-6 pb-28 md:pb-40">
      <div className="mx-auto max-w-[1024px]">
        <Reveal>
          <h2 className="text-center text-4xl font-semibold md:text-5xl">
            What it does
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <div className={tile}>
              <h3 className="text-2xl font-semibold md:text-3xl">
                Four event types,
                <span className="text-text-tertiary"> enforced server-side</span>
              </h3>
              <ul className="mt-10 space-y-3">
                {EVENTS.map((e) => (
                  <li
                    key={e.name}
                    className="num flex items-center gap-4 text-xl text-text-primary md:text-2xl"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-transform duration-500 group-hover:scale-125"
                      style={{ background: e.color, boxShadow: `0 0 16px ${e.color}` }}
                    />
                    {e.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className={tile}>
              <h3 className="text-2xl font-semibold md:text-3xl">
                A 30-day window
              </h3>
              <p className="mt-6 text-lg text-text-secondary">
                Trends, top pages, top buttons, feature adoption and suspicious
                sign-up IPs. One screen, no date pickers.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className={tile}>
              <h3 className="text-2xl font-semibold">LLM brief, on request</h3>
              <p className="num mt-6 inline-block rounded-full border border-[#bf5af2]/40 bg-[#bf5af2]/10 px-3 py-1 text-xs text-[#dabaff]">
                Groq · openai/gpt-oss-120b
              </p>
              <p className="mt-6 text-lg text-text-secondary">
                Runs only when you click Generate, and sees only your
                workspace&apos;s stats.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-2">
            <div className={tile}>
              <h3 className="text-2xl font-semibold md:text-3xl">
                One workspace, one key
              </h3>
              <p className="mt-3 max-w-lg text-lg text-text-secondary">
                JWT for the dashboard, a 64-character API key for events.
                Rotate the key any time.
              </p>
              <div className="mt-8 flex flex-wrap gap-[5px]" aria-hidden>
                {Array.from({ length: 64 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2 w-2 rounded-full bg-white/15 transition-colors duration-700 group-hover:bg-accent-link"
                    style={{ transitionDelay: `${i * 12}ms` }}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function DoesNot() {
  const rows: [string, string][] = [
    ["No client SDK.", "There is one HTTP endpoint. Any fetch works."],
    [
      "No cookie banner, no identity stitching.",
      "You pass a user_id or you don't. Behavix never sets a cookie on your visitors.",
    ],
    [
      "No funnels, cohorts or retention curves.",
      "If you need those, use PostHog or Mixpanel. This project is intentionally smaller.",
    ],
    [
      "No billing, no plans, no team seats.",
      "Everyone gets the same workspace. If costs start to matter, self-host.",
    ],
  ];
  return (
    <section className="border-t border-white/[0.06] bg-subtle px-6 py-28 md:py-40">
      <div className="mx-auto max-w-[880px]">
        <Reveal>
          <h2 className="text-4xl font-semibold md:text-5xl">
            What it doesn&apos;t do
          </h2>
        </Reveal>
        <dl className="mt-16">
          {rows.map(([h, p], i) => (
            <Reveal key={h} delay={i * 0.06}>
              <div className="border-t border-white/[0.08] py-8">
                <dt className="text-2xl font-semibold md:text-3xl">{h}</dt>
                <dd className="mt-2 text-lg text-text-secondary">{p}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden px-6 py-32 text-center md:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-220px] left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(41,151,255,0.18), transparent)",
        }}
      />
      <Reveal className="relative">
        <h2 className="text-5xl font-semibold md:text-6xl">
          Free and
          <br />
          MIT-licensed
        </h2>
        <p className="mt-6 text-xl text-text-secondary">
          One person built this. Expect it to behave that way.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Link href="/register" className="btn-primary">
            Create account
          </Link>
          <Link href="/login" className="link-chevron text-[17px]">
            Log in
            <ChevronRight size={16} strokeWidth={2.25} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-tile">
      <div className="mx-auto flex max-w-[1024px] flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-text-tertiary">
        <p>Behavix, built by Ailesh Sharma · MIT</p>
        <div className="flex items-center gap-5">
          <a href={REPO} className="transition-colors hover:text-text-primary">
            GitHub
          </a>
          <Link href="/login" className="transition-colors hover:text-text-primary">
            Log in
          </Link>
        </div>
      </div>
    </footer>
  );
}
