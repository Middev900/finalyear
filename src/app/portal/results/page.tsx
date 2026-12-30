import { results } from "@/lib/data";

const points: Record<string, number> = { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 };

export default function Results() {
  const units = results.reduce((s, r) => s + r.units, 0);
  const gpa = results.reduce((s, r) => s + r.units * points[r.grade], 0) / units;
  return (
    <>
      <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl">Results</h1>
      <p className="mt-1 text-muted">300 level, second semester. GPA <strong className="text-ink">{gpa.toFixed(2)}</strong> from {units} units. Sample records.</p>
      <div className="panel mt-6 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-line text-sm text-muted">
            <tr>{["Course", "Units", "Score", "Grade"].map((h) => <th key={h} scope="col" className="px-2 py-3 font-semibold first:pl-4 last:pr-4 sm:px-5 sm:py-4 sm:first:pl-5 sm:last:pr-5">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {results.map((r) => (
              <tr key={r.code}>
                <th scope="row" className="py-3 pr-2 pl-4 font-normal sm:px-5 sm:py-4">
                  <span className="block font-semibold whitespace-nowrap sm:inline-block sm:w-24">{r.code}</span> {r.title}
                </th>
                <td className="px-2 sm:px-5">{r.units}</td><td className="px-2 sm:px-5">{r.score}</td><td className="px-2 pr-4 font-semibold sm:px-5">{r.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
