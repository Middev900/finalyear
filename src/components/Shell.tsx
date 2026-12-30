"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Brand, Crest } from "./Crest";
import { Guard, Owl, type OwlMood } from "./characters";
import { Icon, type IconName } from "./icons";
import { ThemeToggle } from "./Theme";

export type Trust = "normal" | "unsure" | "risk";
export const trustCopy: Record<Trust, { mood: OwlMood; title: string; text: string; tone: string }> = {
  normal: { mood: "calm", title: "This looks like you", text: "Nothing to do.", tone: "bg-sage" },
  unsure: { mood: "curious", title: "Something feels different", text: "Confirm with your passkey to carry on.", tone: "bg-amber-soft" },
  risk: { mood: "alert", title: "This does not look like you", text: "The session is being closed.", tone: "bg-brick-soft" },
};

const TrustContext = createContext<Trust>("normal");
export const useTrust = () => useContext(TrustContext);

const nav: { href: string; label: string; icon: IconName }[] = [
  { href: "/portal", label: "Home", icon: "home" },
  { href: "/portal/courses", label: "Courses", icon: "courses" },
  { href: "/portal/results", label: "Results", icon: "results" },
  { href: "/portal/fees", label: "Fees", icon: "fees" },
  { href: "/portal/security", label: "Security", icon: "security" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [trust, setTrust] = useState<Trust>("normal");
  const [checking, setChecking] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const info = trustCopy[trust];

  // Next keeps the portal alive after you leave it. Without this, a session closed as
  // risky would still be risky at the next sign-in and close again straight away.
  useLayoutEffect(() => {
    const d = dialog.current;
    return () => { d?.close(); setTrust("normal"); setChecking(false); };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (trust === "unsure" && d && !d.open) d.showModal();
    if (trust !== "unsure") d?.close();
    if (trust === "risk") {
      const t = setTimeout(() => router.push("/ended"), 1800);
      return () => clearTimeout(t);
    }
  }, [trust, router]);

  function confirm() {
    setChecking(true);
    setTimeout(() => { setChecking(false); setTrust("normal"); }, 1400);
  }

  return (
    <TrustContext.Provider value={trust}>
      <p aria-live="polite" className="sr-only">{info.title}. {info.text}</p>
      {/* Phone: top bar and bottom tabs. Tablet: icon rail. Laptop: full sidebar. */}
      <div className="min-h-dvh md:grid md:grid-cols-[6rem_1fr] lg:grid-cols-[16rem_1fr]">
        <aside className="sticky top-0 z-20 flex items-center gap-1 border-b border-line bg-surface px-4 pt-[max(.5rem,env(safe-area-inset-top))] pb-2 md:h-dvh md:flex-col md:items-stretch md:gap-3 md:overflow-y-auto md:border-r md:border-b-0 md:px-2 md:py-4 lg:px-3">
          <div className="mr-auto md:mx-auto lg:mx-2 lg:mt-1 lg:mb-3">
            <span className="md:max-lg:hidden"><Brand compact /></span>
            <span className="hidden md:max-lg:block"><Crest size={40} /></span>
          </div>

          <nav aria-label="Portal" className="fixed inset-x-0 bottom-0 flex border-t border-line bg-surface px-[max(.25rem,env(safe-area-inset-left))] pb-[env(safe-area-inset-bottom)] md:static md:flex-col md:gap-1 md:border-0 md:p-0">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
                className={`group flex min-h-16 flex-1 flex-col items-center justify-center gap-0.5 rounded-[.625rem] text-xs font-medium md:min-h-14 md:flex-none lg:min-h-11 lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-base ${path === n.href ? "text-pine-dark md:bg-sage" : "text-muted hover:text-ink md:hover:bg-paper"}`}>
                <span className={`rounded-full px-3.5 py-0.5 md:p-0 ${path === n.href ? "bg-sage" : ""}`}><Icon name={n.icon} /></span>
                {n.label}
              </Link>
            ))}
          </nav>

          <Link href="/portal/security" className={`flex items-center rounded-full p-1 text-ink transition-colors md:mt-auto md:justify-center md:rounded-[.875rem] md:p-3 lg:flex-col lg:gap-3 lg:text-center ${info.tone}`}>
            <Owl mood={info.mood} className="size-9 md:size-12 lg:size-18" />
            <span className="text-sm max-lg:sr-only"><span className="block font-semibold">{info.title}</span>{info.text}</span>
          </Link>

          <div className="flex md:flex-col">
            <ThemeToggle className="lg:justify-start lg:px-3" labelClassName="max-lg:sr-only" />
            <Link href="/" className="icon-btn lg:justify-start lg:px-3"><Icon name="signout" /><span className="max-lg:sr-only">Sign out</span></Link>
          </div>
        </aside>

        <main className="min-w-0 px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-8 md:py-8 lg:px-12">
          {/* The sidebar has room for this message; smaller screens show it only when it matters. */}
          {trust !== "normal" && (
            <p className={`mb-6 rounded-[.875rem] p-4 lg:hidden ${info.tone}`}><strong className="block">{info.title}</strong>{info.text}</p>
          )}
          <div className="mx-auto max-w-4xl">{children}</div>
          <fieldset className="mx-auto mt-12 flex max-w-4xl md:mt-16 flex-wrap items-center gap-2 border-t border-line pt-4 text-sm">
            <legend className="sr-only">Demo controls</legend>
            <span className="mr-2 text-muted max-sm:w-full">Demo only, preview a risk level:</span>
            {(["normal", "unsure", "risk"] as Trust[]).map((t) => (
              <button key={t} type="button" aria-pressed={trust === t} onClick={() => setTrust(t)}
                className={`btn btn-quiet btn-sm ${trust === t ? "!border-pine" : ""}`}>
                {{ normal: "Low", unsure: "Medium", risk: "High" }[t]}
              </button>
            ))}
          </fieldset>
        </main>
      </div>

      <dialog ref={dialog} aria-labelledby="stepup-title" onCancel={(e) => e.preventDefault()}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-[.875rem] bg-surface border border-line p-6 text-center text-ink backdrop:bg-black/55">
        <Guard mood={checking ? "checking" : "idle"} className="mx-auto h-36 sm:h-44 [@media(max-height:30rem)]:hidden" />
        <h2 id="stepup-title" className="mt-3 text-xl font-bold">Quick check: is this still you?</h2>
        <p className="mt-2 text-muted">Your typing or pointer movement changed. Your work is kept.</p>
        <button type="button" onClick={confirm} disabled={checking} className="btn btn-primary mt-5 w-full">
          {checking ? "Waiting for your device…" : "Confirm with passkey"}
        </button>
        <button type="button" onClick={() => router.push("/")} className="btn btn-quiet mt-2 w-full">Sign out instead</button>
      </dialog>
    </TrustContext.Provider>
  );
}
