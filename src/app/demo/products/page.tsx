"use client";
import { useState } from "react";
import { Heart, Search } from "lucide-react";
import { products } from "../catalog";

export default function DemoProducts() {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<string[]>([]);
  const shown = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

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

      <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <article key={p.id}>
            <div className="relative aspect-square rounded-2xl" style={{ background: p.color }}>
              <button
                data-feature="wishlist"
                aria-label={`Save ${p.name} to wishlist`}
                className="absolute right-3 top-3 rounded-full bg-white/80 p-2 transition-colors hover:bg-white"
              >
                <Heart size={16} />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-stone-500">${p.price}</p>
              </div>
              <button
                data-track={`add-to-cart:${p.id}`}
                onClick={() => setCart((c) => [...c, p.id])}
                className="rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-[background-color,transform] hover:bg-stone-700 active:scale-95"
              >
                Add to cart
              </button>
            </div>
          </article>
        ))}
        {shown.length === 0 && <p className="text-stone-500">Nothing matches “{query}”.</p>}
      </div>
    </section>
  );
}
