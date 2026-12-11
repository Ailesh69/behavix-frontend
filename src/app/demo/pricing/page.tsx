import Link from "next/link";

const plans = [
  { id: "starter", name: "Starter", price: "Free", perks: ["Standard shipping", "Members' newsletter"] },
  { id: "plus", name: "Plus", price: "$5/mo", perks: ["Free shipping", "Early access to drops"] },
  { id: "pro", name: "Pro", price: "$12/mo", perks: ["Free express shipping", "Free returns", "Repairs included"] },
];

export default function DemoPricing() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-14">
      <h1 className="text-center text-4xl font-semibold tracking-tight">Membership</h1>
      <p className="mt-3 text-center text-stone-600">Made-up plans for a made-up shop. The clicks are real.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.id} className="flex flex-col rounded-2xl border border-stone-200 bg-white p-7">
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="mt-2 text-3xl font-semibold">{p.price}</p>
            <ul className="mt-5 flex-1 space-y-2 text-stone-600">
              {p.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <Link
              href="/demo/signup"
              data-track={`start-trial:${p.id}`}
              className="mt-7 rounded-full bg-stone-900 py-3 text-center text-[15px] font-medium text-white transition-colors hover:bg-stone-700"
            >
              Start trial
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
