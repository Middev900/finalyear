import Link from "next/link";
import { Students } from "@/components/characters";
import { courses, fees, naira, student } from "@/lib/data";

export default function Home() {
  const owing = fees.reduce((s, f) => s + f.amount - f.paid, 0);
  const todo = [
    { href: "/portal/courses", title: "Register your courses", detail: `${courses.length} courses open for 400 level`, action: "Choose courses" },
    { href: "/portal/fees", title: "Outstanding fees", detail: `${naira(owing)} laboratory levy unpaid`, action: "View fees" },
    { href: "/portal/results", title: "Results released", detail: "300 level, second semester", action: "See results" },
  ];
  return (
    <>
      <div className="flex flex-col gap-4 rounded-[.875rem] bg-scene px-5 pt-5 sm:flex-row sm:px-6 sm:pt-6 sm:items-end sm:justify-between">
        <div className="sm:pb-6">
          <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl">Welcome, {student.first}</h1>
          <p className="mt-1 text-ink/85">{student.programme}, {student.level} level <span className="block">{student.matric}</span></p>
        </div>
        <Students className="w-52 shrink-0 self-end sm:w-56 lg:w-64" />
      </div>
      <h2 className="mt-8 text-xl sm:mt-10 font-bold">This week</h2>
      <ul className="panel mt-3 divide-y divide-line">
        {todo.map((t) => (
          <li key={t.href} className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
            <div><h3 className="font-semibold">{t.title}</h3><p className="text-muted">{t.detail}</p></div>
            <Link href={t.href} className="btn btn-quiet">{t.action}</Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">Sample student and records.</p>
    </>
  );
}
