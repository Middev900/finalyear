import { fees, naira } from "@/lib/data";

export default function Fees() {
  const owing = fees.reduce((s, f) => s + f.amount - f.paid, 0);
  return (
    <>
      <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl">Fees</h1>
      <p className="mt-1 text-muted">Outstanding: <strong className="text-ink">{naira(owing)}</strong>. Sample figures; no payments are taken.</p>
      <ul className="panel mt-6 divide-y divide-line">
        {fees.map((f) => (
          <li key={f.item} className="grid grid-cols-[1fr_auto] items-center gap-x-5 p-4 sm:grid-cols-[1fr_auto_5.5rem] sm:p-5">
            <span className="font-semibold">{f.item}</span>
            <span className="row-start-2 tabular-nums sm:row-start-1">{naira(f.amount)}</span>
            <span className={`row-span-2 justify-self-end rounded-full px-3 py-1 text-sm font-semibold sm:row-span-1 ${f.paid >= f.amount ? "bg-sage text-pine-dark" : "bg-amber-soft text-amber"}`}>{f.paid >= f.amount ? "Paid" : "Unpaid"}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
