# finalyear

Passwordless portal with continuous behavioural analysis.

A final year project prototype: students sign in with a passkey, and the portal keeps checking during the session that it is still the same student. It measures timing and movement only, never what is typed.

Oakmere University is fictional and all student data is sample data.

## Status

The interface is built. Passkeys, the database and the behaviour checks are still simulated.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Any matric number signs in for now. The Low, Medium and High buttons at the bottom of each portal page preview the risk levels.

## Stack

Next.js, TypeScript and Tailwind CSS. Planned: Postgres on Neon with Prisma, hosted on Vercel.
