import Link from "next/link";
import { products } from "./catalog";

export default function DemoHome() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 text-center">
        <h1 className="mx-auto max-w-3xl text-5xl font-semibold tracking-tight md:text-6xl">
          Everyday things, made to last.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-stone-600">
          Browse, add something to your cart, start a trial. Then open this shop&apos;s analytics
          and find your own clicks.
        </p>
        <div className="mt-9 flex justify-center gap-3">
          <Link
            href="/demo/products"
            data-track="hero:shop-now"
            className="rounded-full bg-stone-900 px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-stone-700"
          >
            Shop now
          </Link>
          <Link
            href="/demo/pricing"
            data-track="hero:see-membership"
            className="rounded-full border border-stone-300 px-6 py-3 text-[15px] font-medium transition-colors hover:border-stone-900"
          >
            See membership
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-3">
        {products.slice(0, 3).map((p) => (
          <Link
            key={p.id}
            href="/demo/products"
            data-track={`featured:${p.id}`}
            className="group block"
          >
            <div
              className="aspect-[4/5] rounded-2xl transition-transform duration-300 group-hover:scale-[1.02]"
              style={{ background: p.color }}
            />
            <p className="mt-3 font-medium">{p.name}</p>
            <p className="text-stone-500">${p.price}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
