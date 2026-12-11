"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { onTracked, openDemoDashboard, track, type LogEntry } from "./track";

const nav = [
  { label: "Home", href: "/demo" },
  { label: "Products", href: "/demo/products" },
  { label: "Pricing", href: "/demo/pricing" },
  { label: "Sign up", href: "/demo/signup" },
];

export default function DemoShopLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [log, setLog] = useState<LogEntry[]>([]);
  const [opening, setOpening] = useState(false);
  const [openError, setOpenError] = useState(false);

  useEffect(() => onTracked((e) => setLog((l) => [e, ...l].slice(0, 5))), []);
  useEffect(() => {
    track({ event_type: "page_visit", page_url: pathname });
  }, [pathname]);

  // One listener tracks every element marked data-track / data-feature.
  function handleClick(e: React.MouseEvent) {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track],[data-feature]");
    if (!el) return;
    if (el.dataset.track) track({ event_type: "button_click", button_id: el.dataset.track });
    if (el.dataset.feature) track({ event_type: "feature_usage", feature_name: el.dataset.feature });
  }

  async function seeAnalytics() {
    setOpening(true);
    setOpenError(false);
    try {
      await openDemoDashboard();
      router.push("/dashboard");
    } catch {
      setOpenError(true);
      setOpening(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900" onClick={handleClick}>
      <div className="bg-stone-900 px-4 py-2 text-center text-[13px] text-stone-200">
        Demo shop: a made-up store wired to the Behavix API. Your clicks are sent as real events.{" "}
        <Link href="/" className="underline underline-offset-2 hover:text-white">
          Back to Behavix
        </Link>
      </div>

      <header className="border-b border-stone-200 bg-[#faf8f5]/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/demo" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <ShoppingBag size={20} strokeWidth={2} /> Fieldnote Goods
          </Link>
          <nav className="hidden gap-7 text-[15px] text-stone-600 sm:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={pathname === n.href ? "text-stone-900" : "transition-colors hover:text-stone-900"}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="pb-48">{children}</main>

      <aside
        aria-label="Events sent by this page"
        className="fixed bottom-4 left-4 z-40 w-[min(360px,calc(100vw-2rem))] rounded-2xl bg-stone-900/95 p-4 text-[12px] text-stone-300 shadow-2xl backdrop-blur"
      >
        <p className="mb-2 font-medium text-white">Live: events this page sent</p>
        {log.length === 0 ? (
          <p className="text-stone-500">Click something to send an event.</p>
        ) : (
          <ul aria-live="polite" className="num space-y-1">
            {log.map((e) => (
              <li key={e.at + (e.button_id ?? e.page_url ?? e.feature_name ?? "")} className="flex gap-2">
                <span className={e.status === 200 ? "text-emerald-400" : "text-rose-400"}>
                  {e.status === 200 ? "200" : e.status}
                </span>
                <span className="text-stone-400">{e.event_type}</span>
                <span className="truncate text-white">{e.button_id ?? e.feature_name ?? e.page_url ?? ""}</span>
              </li>
            ))}
          </ul>
        )}
      </aside>

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        {openError && (
          <p role="alert" className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs text-white">
            Could not open the demo dashboard. Try again.
          </p>
        )}
        <button
          onClick={seeAnalytics}
          disabled={opening}
          className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-5 py-3 text-[15px] font-medium text-white shadow-xl transition-[transform,background-color] hover:bg-[#0077ed] active:scale-[0.97] disabled:opacity-70"
        >
          {opening ? "Opening…" : "See this shop's analytics"}
          <ArrowUpRight size={16} strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}
