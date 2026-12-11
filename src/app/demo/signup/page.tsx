"use client";
import { useState } from "react";
import { track } from "../track";

export default function DemoSignup() {
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    track({ event_type: "signup", page_url: "/demo/signup" }); // nothing you type is sent or stored
    setDone(true);
  }

  return (
    <section className="mx-auto max-w-md px-6 pt-14">
      <h1 className="text-4xl font-semibold tracking-tight">Join Fieldnote</h1>
      {done ? (
        <p role="status" className="mt-6 text-lg text-stone-700">
          You&apos;re in. That sent a <code className="rounded bg-stone-200 px-1.5">signup</code> event. Open the
          analytics to see it.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-4">
          <p className="text-sm text-stone-500">Demo form: what you type is not sent anywhere.</p>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Name</span>
            <input required className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-stone-900" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">Email</span>
            <input required type="email" className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-stone-900" />
          </label>
          <button className="w-full rounded-full bg-stone-900 py-3 text-[15px] font-medium text-white transition-colors hover:bg-stone-700">
            Create account
          </button>
        </form>
      )}
    </section>
  );
}
