"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/Logo";

const nav = [
  { label: "Overview", href: "/dashboard" },
  { label: "Insights", href: "/dashboard/insights" },
  { label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    try {
      const [, payloadPart] = token.split(".");
      const payload = JSON.parse(atob(payloadPart));
      if (payload.exp && payload.exp * 1000 < Date.now()) {
        localStorage.removeItem("token");
        router.push("/login");
      }
    } catch {
      localStorage.removeItem("token");
      router.push("/login");
    }
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("demo");
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-canvas text-text-primary">
      <header className="glass sticky top-0 z-30 border-b border-white/[0.06]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-8">
            <Logo href="/dashboard" />
            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={
                      "relative rounded-full px-4 py-1.5 text-sm transition-colors duration-200 " +
                      (active
                        ? "text-text-primary"
                        : "text-text-secondary hover:text-text-primary")
                    }
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-white/[0.1]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <button
            onClick={handleLogout}
            className="hidden rounded-full px-4 py-1.5 text-sm text-text-secondary transition-colors hover:bg-white/[0.06] hover:text-text-primary md:inline-flex"
          >
            Log out
          </button>

          <button
            className="rounded-full p-2 text-text-primary transition-colors hover:bg-white/[0.06] md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-white/[0.06] md:hidden"
            >
              <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      "py-2.5 text-xl font-semibold " +
                      (pathname === item.href ? "text-text-primary" : "text-text-secondary")
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="py-2.5 text-left text-xl font-semibold text-text-tertiary"
                >
                  Log out
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>{children}</main>
    </div>
  );
}
