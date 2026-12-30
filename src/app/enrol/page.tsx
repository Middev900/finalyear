"use client";
import Link from "next/link";
import { useState } from "react";
import { Brand } from "@/components/Crest";
import { Owl, Students } from "@/components/characters";
import { ThemeToggle } from "@/components/Theme";

const steps = [
  { name: "Confirm who you are", text: "Enter your matric number and the one-time code from the registry.", action: "Confirm identity" },
  { name: "Create your passkey", text: "Your device keeps the private key. The portal only stores the public half, so there is nothing to phish or leak.", action: "Create passkey" },
  { name: "Add a backup", text: "Register a second device now, so a lost phone does not lock you out.", action: "Add backup passkey" },
];

export default function Enrol() {
  const [step, setStep] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const [matric, setMatric] = useState("");
  const [code, setCode] = useState("");
  const done = step === steps.length;

  return (
    <main className="mx-auto max-w-5xl px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-8 sm:px-6 sm:pt-8">
      <header className="flex items-center justify-between gap-4">
        <Brand compact />
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/" className="py-2.5 text-sm font-semibold text-pine underline underline-offset-4"><span className="max-sm:hidden">Back to sign in</span><span className="sm:hidden">Sign in</span></Link>
          <ThemeToggle />
        </div>
      </header>
      <div className="mt-8 grid items-start gap-10 md:mt-12 wide:grid-cols-2">
        <div>
          <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl">{done ? "You are set up" : "Set up your passkey"}</h1>
          <ol className="mt-6 space-y-3 sm:mt-8">
            {steps.map((s, i) => (
              <li key={s.name} aria-current={i === step ? "step" : undefined} className={`rounded-[.875rem] border p-4 ${i === step ? "border-pine bg-surface" : "border-line"}`}>
                <h2 className="flex items-center justify-between gap-3 font-semibold">
                  <span>{i + 1}. {s.name}</span>
                  {i < step && <span className="text-sm text-pine">{i === 2 && skipped ? "Skipped" : "Done"}</span>}
                </h2>
                {i === step && (
                  <form className="rise mt-2" onSubmit={(e) => { e.preventDefault(); setStep(step + 1); }}>
                    <p className="text-muted">{s.text}</p>
                    {i === 0 && (
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <label className="text-sm font-semibold">Matric number<input required value={matric} onChange={(e) => setMatric(e.target.value)} placeholder="OAK/2022/0417" className="field mt-2" /></label>
                        <label className="text-sm font-semibold">Registry code<input required value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" placeholder="6 digits" pattern="[0-9]{6}" title="The code is 6 digits" className="field mt-2" /></label>
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button className="btn btn-primary">{s.action}</button>
                      {i === 2 && <button type="button" className="btn btn-quiet" onClick={() => { setSkipped(true); setStep(3); }}>Skip for now</button>}
                    </div>
                  </form>
                )}
              </li>
            ))}
          </ol>
          {done && <Link href="/portal" className="btn btn-primary mt-6">Open my portal</Link>}
          <p className="mt-6 text-sm text-muted">Preview: nothing is sent or saved yet.</p>
        </div>
        <div className="rounded-[.875rem] bg-scene px-5 pt-5 sm:px-6 sm:pt-6">
          <div className="flex items-center gap-4">
            <Owl mood={done ? "calm" : "curious"} />
            <p>{done ? "All good. I will keep watch while you work." : "I am Pip. I learn your rhythm, never your words."}</p>
          </div>
          <Students className="mx-auto mt-6 w-full max-w-md" />
        </div>
      </div>
    </main>
  );
}
