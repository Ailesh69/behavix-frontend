"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

export function AuthShell({
  title,
  subtitle,
  switchHref,
  switchText,
  switchLink,
  children,
}: {
  title: string;
  subtitle: string;
  switchHref: string;
  switchText: string;
  switchLink: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-canvas">
      <header className="glass sticky top-0 z-20 border-b border-white/[0.06]">
        <div className="mx-auto flex h-12 max-w-[1024px] items-center justify-between px-6">
          <Logo />
          <p className="text-xs text-text-secondary">
            {switchText}{" "}
            <Link href={switchHref} className="text-accent-link hover:underline">
              {switchLink}
            </Link>
          </p>
        </div>
      </header>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center px-6 py-16"
      >
        <h1 className="text-center text-[40px] font-semibold leading-[1.07] md:text-[56px]">{title}</h1>
        <p className="mt-3 text-center text-[19px] text-text-secondary">{subtitle}</p>
        <div className="mt-12">{children}</div>
      </motion.section>
    </main>
  );
}

export function Field(props: {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
  helper?: string;
}) {
  return (
    <div className="relative">
      <input
        id={props.id}
        type={props.type}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        autoComplete={props.autoComplete}
        placeholder=" "
        title={props.placeholder}
        required={props.required}
        aria-describedby={props.helper ? `${props.id}-help` : undefined}
        className="peer h-14 w-full rounded-xl border border-[#424245] bg-transparent px-4 pb-1.5 pt-5 text-[17px] text-text-primary outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent-link focus:shadow-[0_0_0_3px_rgba(41,151,255,0.25)]"
      />
      {/* Apple ID-style floating label: sits in the field, lifts on focus or when filled. */}
      <label
        htmlFor={props.id}
        className="pointer-events-none absolute left-4 top-7 -translate-y-1/2 text-[17px] text-text-tertiary transition-all duration-200 peer-focus:top-[18px] peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-[18px] peer-[:not(:placeholder-shown)]:text-xs"
      >
        {props.label}
      </label>
      {props.helper && (
        <p id={`${props.id}-help`} className="mt-2 text-xs text-text-tertiary">
          {props.helper}
        </p>
      )}
    </div>
  );
}
