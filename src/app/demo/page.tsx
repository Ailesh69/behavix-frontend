"use client";
import { useState } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { categories, photoFor, products } from "./catalog";

export default function DemoHome() {
  const [cart, setCart] = useState<string[]>([]);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Fieldnote Goods
          </h1>
          <p className="mt-2 max-w-xl text-stone-600">
            24 items across 4 categories. Click anything — every page view,
            button click, search and sign-up is sent to Behavix.
          </p>
        </div>
        <p className="num rounded-full border border-stone-300 bg-white px-4 py-2 text-sm text-stone-600">
          {cart.length} in cart
        </p>
      </div>

      <nav className="mt-8 flex flex-wrap gap-2 text-sm">
        {categories.map((c) => (
          <a
            key={c}
            href={`#${slug(c)}`}
            className="rounded-full border border-stone-300 bg-white px-4 py-1.5 text-stone-700 transition-colors hover:border-stone-900 hover:text-stone-900"
          >
            {c}
          </a>
        ))}
      </nav>

      {categories.map((cat) => (
        <section key={cat} id={slug(cat)} className="scroll-mt-24 pt-14">
          <div className="flex items-end justify-between border-b border-stone-200 pb-3">
            <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
              {cat}
            </h2>
            <span className="num text-sm text-stone-500">
              {products.filter((p) => p.category === cat).length} items
            </span>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products
              .filter((p) => p.category === cat)
              .map((p) => (
                <article key={p.id}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-200">
                    <Image
                      src={photoFor(p)}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                      unoptimized
                    />
                    <button
                      data-feature="wishlist"
                      aria-label={`Save ${p.name} to wishlist`}
                      className="absolute right-3 top-3 rounded-full bg-white/85 p-2 transition-colors hover:bg-white"
                    >
                      <Heart size={16} />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{p.name}</p>
                      <p className="num text-stone-500">${p.price}</p>
                    </div>
                    <button
                      data-track={`add-to-cart:${p.id}`}
                      onClick={() => setCart((c) => [...c, p.id])}
                      className="shrink-0 rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-[background-color,transform] hover:bg-stone-700 active:scale-95"
                    >
                      Add
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </section>
  );
}

function slug(s: string): string {
  return s.toLowerCase().replace(/\s+/g, "-");
}
