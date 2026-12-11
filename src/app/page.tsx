"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Motion";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "https://behavix-backend.onrender.com";
const REPO = "https://github.com/Ailesh69/behavix";
const ease = [0.16, 1, 0.3, 1] as const;

const codeSnippet = `fetch("${API_BASE}/events", {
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
});`;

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
        className="pointer-events-none absolute left-1/2 top-0 -z-0 h-[640px] w-[1100px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(41,151,255,0.38), rgba(124,58,237,0.28) 50%, rgba(236,72,153,0.12) 75%, transparent)",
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

  return (
    <section className="px-6 pb-28 md:pb-40" style={{ perspective: 1400 }}>
      <motion.div
        ref={ref}
        style={{ rotateX, scale, opacity, transformOrigin: "50% 100%" }}
        className="mx-auto max-w-[880px]"
      >
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0f] shadow-[0_40px_120px_-30px_rgba(41,151,255,0.35),0_0_0_1px_rgba(255,255,255,0.04)]">
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="num ml-3 text-xs text-text-tertiary">
              POST /events
            </span>
            <span className="num ml-auto hidden text-xs text-text-tertiary sm:inline">
              any client · any language
            </span>
          </div>
          <pre className="num overflow-x-auto px-6 py-6 text-[13px] leading-[1.75] text-[#d2d2d7] md:px-8 md:text-[15px]">
            <Highlighted code={codeSnippet} />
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

// Xcode-dark-style colouring: strings, object keys, and call names.
function Highlighted({ code }: { code: string }) {
  const parts = code.split(/("(?:[^"\\]|\\.)*"|\b[a-z_]+(?=:)|\b(?:fetch|JSON|stringify)\b)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('"'))
          return (
            <span key={i} className="text-[#ff8170]">
              {p}
            </span>
          );
        if (/^(fetch|JSON|stringify)$/.test(p))
          return (
            <span key={i} className="text-[#67b7a4]">
              {p}
            </span>
          );
        if (/^[a-z_]+$/.test(p))
          return (
            <span key={i} className="text-[#dabaff]">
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
              <p
                className="font-display text-[120px] font-semibold leading-none tracking-[-0.05em]"
                style={{
                  background: "linear-gradient(180deg,#f5f5f7,#2997ff)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                30
              </p>
              <p className="mt-4 text-lg text-text-secondary">
                <span className="text-text-primary">days of trends</span>, top
                pages, top buttons, feature adoption and suspicious sign-up IPs.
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
        className="pointer-events-none absolute bottom-[-300px] left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(191,90,242,0.35), rgba(41,151,255,0.25) 55%, transparent)",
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
