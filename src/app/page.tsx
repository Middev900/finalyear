"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import { Brand } from "@/components/Crest";
import { Gate, Guard, type GuardMood } from "@/components/characters";
import { ThemeToggle } from "@/components/Theme";

export default function SignIn() {
  const router = useRouter();
  const [matric, setMatric] = useState("");
  const [mood, setMood] = useState<GuardMood>("idle");
  const [error, setError] = useState("");

  // Next keeps this page alive after you leave it, so start fresh for the next sign-in.
  useLayoutEffect(() => () => { setMood("idle"); setError(""); setMatric(""); }, []);

  const speech = {
    idle: "Good day. Matric number, please. No password needed.",
    checking: "One moment. Confirm it is you on your device.",
    welcome: "That is you. Welcome back.",
    stop: "I need your matric number first.",
  }[mood];

  // Preview only: the real WebAuthn request replaces these timers.
  function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (!matric.trim()) {
      setError("Enter your matric number, for example OAK/2022/0417.");
      setMood("stop");
      return;
    }
    setError("");
    setMood("checking");
    setTimeout(() => setMood("welcome"), 1400);
    setTimeout(() => router.push("/portal"), 2900);
  }

  const busy = mood === "checking" || mood === "welcome";

  return (
    <main className="flex min-h-dvh flex-col bg-surface wide:grid wide:grid-cols-[1.15fr_1fr] wide:grid-rows-[auto_1fr_auto]">
      <header className="flex items-center justify-between gap-4 px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-3 wide:col-start-2 wide:mx-auto wide:w-full wide:max-w-lg wide:px-8 lg:pt-8">
        <Brand />
        <ThemeToggle className="-mr-2.5" />
      </header>

      {/* Phone: guard and speech side by side, above the form. Wide: a full-height gate scene. */}
      <section className="relative flex h-44 shrink-0 items-end justify-center gap-4 overflow-hidden bg-scene px-6 sm:h-72 wide:sticky wide:top-0 wide:col-start-1 wide:row-span-3 wide:row-start-1 wide:h-dvh wide:flex-col wide:items-center wide:justify-end wide:gap-3 wide:pt-6">
        <div className="absolute bottom-0 left-1/2 aspect-[520/320] h-full -translate-x-1/2 wide:h-auto wide:w-full wide:max-w-2xl">
          <div className="absolute inset-x-[-100vw] bottom-0 h-[6.25%] bg-(--art-ground)" />
          <Gate className="relative size-full" />
        </div>
        <Guard mood={mood} className="relative h-[92%] shrink-0 wide:order-2 wide:h-auto wide:max-h-[24rem] wide:min-h-0 wide:shrink" />
        <p key={mood} aria-live="polite" className="rise panel relative mb-16 max-w-xs px-4 py-3 max-sm:text-sm sm:mb-28 wide:mb-0 wide:shrink-0 wide:text-center">
          {speech}
          <span className="absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rotate-45 border-b border-l border-line bg-surface wide:top-auto wide:-bottom-1.5 wide:left-1/2 wide:-translate-x-1/2 wide:translate-y-0 wide:border-r wide:border-l-0" />
        </p>
      </section>

      <form onSubmit={signIn} noValidate className="mx-auto w-full max-w-md px-6 py-8 wide:col-start-2 wide:max-w-lg wide:self-center wide:px-8">
        <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl">Sign in to your portal</h1>
        <p className="mt-2 text-muted">Use your fingerprint, face or device PIN.</p>
        <label htmlFor="matric" className="mt-6 block text-sm font-semibold sm:mt-8">Matric number</label>
        <input id="matric" value={matric} onChange={(e) => setMatric(e.target.value)} autoComplete="username webauthn" autoCapitalize="characters" spellCheck={false} placeholder="OAK/2022/0417"
          aria-invalid={!!error} aria-describedby={error ? "matric-error" : undefined}
          className="field mt-2" />
        {error && <p id="matric-error" className="mt-2 text-sm text-brick">{error}</p>}
        <button type="submit" disabled={busy} className="btn btn-primary mt-4 w-full">
          {mood === "checking" ? "Waiting for your device…" : mood === "welcome" ? "Signed in" : "Sign in with passkey"}
        </button>
        <p className="mt-4 text-sm">New here? <Link href="/enrol" className="inline-block py-2 font-semibold text-pine underline underline-offset-4">Set up your passkey</Link></p>
      </form>

      <p className="mt-auto px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-sm text-muted wide:col-start-2 wide:mx-auto wide:w-full wide:max-w-lg wide:px-8 lg:pb-8">Final year project prototype. Oakmere is a fictional university. Passkey prompts are simulated for now.</p>
    </main>
  );
}
