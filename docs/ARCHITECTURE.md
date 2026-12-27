# Architecture

The site is a single static App Router page. `src/data/wedding.json` is the editable content source, `src/types/wedding.ts` defines the contract, `src/contexts/InvitationContext.tsx` owns browser preferences, and `src/components` contains typed reusable primitives. `next.config.ts` uses `output: "export"`; there are no API routes, server actions, databases, or authentication.
