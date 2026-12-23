# Mission: How my own website (pweb) works

## Why
I own this personal site and want to change and debug it with confidence, instead of treating the build and the React startup code as a black box.

## Success looks like
- I can explain, step by step, what `pnpm build` produces and why the page shows content before JavaScript loads.
- I can explain `hydrateRoot` vs `createRoot` and why `main.tsx` picks one.
- I can spot and fix a hydration mismatch if I add new content to `App.tsx`.

## Constraints
- Short lessons, plain-language explanations first, tied to real files in this repo.

## Out of scope
- Full-stack frameworks (Next.js, TanStack Start), streaming SSR, React Server Components.
