"use client";
import { useState } from "react";
import { trustCopy, useTrust } from "@/components/Shell";
import { Owl } from "@/components/characters";

export default function Security() {
  const trust = useTrust();
  const info = trustCopy[trust];
  const [keys, setKeys] = useState([{ name: "This laptop", note: "Added at setup" }, { name: "Backup phone", note: "Added at setup" }]);
  return (
    <>
      <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl">Security</h1>
      <div className={`mt-6 flex items-center gap-4 rounded-[.875rem] p-4 sm:gap-5 sm:p-5 ${info.tone}`}>
        <Owl mood={info.mood} className="size-18 sm:size-24" />
        <div><h2 className="text-xl font-bold">{info.title}</h2><p>{info.text}</p></div>
      </div>
      <h2 className="mt-10 text-xl font-bold">What Pip watches</h2>
      <div className="panel mt-3 grid gap-6 p-4 sm:grid-cols-2 sm:p-5">
        <div><h3 className="font-semibold">Collected</h3><p className="text-muted">How long keys are held and the gaps between them, pointer and touch speed, click timing and which pages you move between.</p></div>
        <div><h3 className="font-semibold">Never collected</h3><p className="text-muted">What you type, your messages, or your fingerprint and face. Biometrics stay on your device.</p></div>
      </div>
      <h2 className="mt-10 text-xl font-bold">Your passkeys</h2>
      <ul className="panel mt-3 divide-y divide-line">
        {keys.map((k) => (
          <li key={k.name} className="flex items-center justify-between gap-3 p-4 sm:p-5">
            <div><h3 className="font-semibold">{k.name}</h3><p className="text-muted">{k.note}</p></div>
            <button type="button" className="btn btn-quiet" disabled={keys.length === 1} title={keys.length === 1 ? "You need at least one passkey" : undefined}
              onClick={() => setKeys(keys.filter((x) => x.name !== k.name))}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">Preview data. Your last passkey cannot be removed.</p>
    </>
  );
}
