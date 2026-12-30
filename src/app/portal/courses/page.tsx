"use client";
import { useState } from "react";
import { courses } from "@/lib/data";

const MAX = 24;

export default function Courses() {
  const [picked, setPicked] = useState<string[]>(["CSC 499"]);
  const [saved, setSaved] = useState(false);
  const units = courses.filter((c) => picked.includes(c.code)).reduce((s, c) => s + c.units, 0);

  function toggle(code: string) {
    setSaved(false);
    setPicked((p) => (p.includes(code) ? p.filter((c) => c !== code) : [...p, code]));
  }

  return (
    <>
      <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl">Course registration</h1>
      <p className="mt-1 text-muted">First semester. Choose up to {MAX} units.</p>
      <ul className="panel mt-6 divide-y divide-line">
        {courses.map((c) => {
          const on = picked.includes(c.code);
          return (
            <li key={c.code}>
              <label className="flex cursor-pointer items-center gap-4 p-4 hover:bg-paper">
                <input type="checkbox" checked={on} disabled={!on && units + c.units > MAX} onChange={() => toggle(c.code)} className="size-5 shrink-0 accent-pine" />
                <span className="min-w-0 flex-1 sm:flex sm:gap-4">
                  <span className="block font-semibold sm:w-20 sm:shrink-0">{c.code}</span>
                  <span className="block">{c.title}</span>
                </span>
                <span className="shrink-0 text-sm text-muted">{c.units} units</span>
              </label>
            </li>
          );
        })}
      </ul>
      {/* On phones the unit count stays in view above the tabs while you choose. */}
      <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-10 -mx-4 mt-5 flex items-center justify-between gap-3 border-t border-line bg-paper px-4 py-3 sm:-mx-8 sm:px-8 md:static md:mx-0 md:border-0 md:p-0">
        <p aria-live="polite" className="font-semibold">{units} of {MAX} units{saved && <span className="block text-sm text-pine sm:ml-3 sm:inline sm:text-base">Saved for this preview</span>}</p>
        <button type="button" className="btn btn-primary shrink-0" disabled={!picked.length} onClick={() => setSaved(true)}>Submit registration</button>
      </div>
    </>
  );
}
