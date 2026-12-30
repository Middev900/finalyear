import Link from "next/link";
import { Brand } from "@/components/Crest";
import { Gate, Guard } from "@/components/characters";

export default function Ended() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center px-6 pt-[max(2rem,env(safe-area-inset-top))] pb-8 text-center">
      <Brand />
      <div className="relative mt-10 flex aspect-[520/320] w-full max-w-md items-end justify-center">
        <Gate className="absolute bottom-0 w-full" />
        <Guard mood="stop" className="relative h-[76%]" />
      </div>
      <h1 className="mt-8 text-[1.75rem] leading-tight font-bold tracking-tight">We signed you out</h1>
      <p className="mt-3 max-w-md text-muted">Activity in this session looked very different from yours, so we closed it to protect your account. If it was you, sign in again.</p>
      <Link href="/" className="btn btn-primary mt-6">Sign in again</Link>
    </main>
  );
}
