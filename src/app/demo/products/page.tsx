"use client";
import { useState } from "react";
import Image from "next/image";
import { Heart, Search } from "lucide-react";
import { categories, photoFor, products, type Category } from "../catalog";

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];

export default function DemoProducts() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [cart, setCart] = useState<string[]>([]);

  const shown = products
    .filter((p) => filter === "All" || p.category === filter)
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="mx-auto max-w-6xl px-6 pt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Products</h1>
          <p className="mt-2 text-stone-600">
            {cart.length} item{cart.length === 1 ? "" : "s"} in your cart
          </p>
        </div>
        <label className="flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2">
          <Search size={16} className="text-stone-400" aria-hidden />
          <span className="sr-only">Search products</span>
          <input
            data-feature="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-44 bg-transparent text-[15px] outline-none"
          />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap gap-2 text-sm">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              data-feature={`filter:${f.toLowerCase()}`}
              onClick={() => setFilter(f)}
              className={
                "rounded-full border px-4 py-1.5 transition-colors " +
                (active
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:border-stone-900 hover:text-stone-900")
              }
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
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
        {shown.length === 0 && (
          <p className="text-stone-500">Nothing matches &ldquo;{query}&rdquo;.</p>
        )}
      </div>
    </section>
  );
}
