# Claude skills — recipe-app

Instructions for working with this project.

---

## Next.js version

The project uses **Next.js 16** — read `node_modules/next/dist/docs/` before writing any Next.js code. APIs and conventions may differ from training data.

---

## Route structure

- `src/app/(auth)/` — protected pages, layout checks the session
- `src/app/(public)/` — public pages, no auth check
- `src/app/api/auth/[...nextauth]/` — NextAuth handler, do not touch

---

## Data mutations

All create/update/delete operations go through **Server Actions** in `src/actions/`. Do not create new API routes.

```ts
// example client-side call
import { createIngredient } from '@/actions/ingredient';
await createIngredient(data);
```

---

## Global state

Zustand stores in `src/store/`:
- `auth.ts` — session, auth status
- `ingredient.ts` — ingredient list
- `recipe.ts` — recipe list

After a Server Action, update the store locally — do not re-fetch.

---

## Forms

React Hook Form + Zod. Validation schemas in `src/shema/zod.ts`. New forms should follow the pattern in `src/forms/ingredient.tsx`.

---

## UI

MUI v9. Theme in `src/theme.ts`:
- Brand colors — `brand` object at the top of the file
- Component overrides — `components` section
- Do not duplicate styles via `sx` if they can be added to the theme

Use Tailwind only for layout utilities (`flex`, `min-h-screen`, etc.), not for styling MUI components.

---

## Database

Prisma v7 with PostgreSQL. Client in `src/lib/prisma.ts`. Schema in `prisma/schema.prisma`. After changing the schema — run `npx prisma generate`.

---

## Authentication

NextAuth v5 (beta). Config in `src/auth/auth.ts`. Credentials provider with bcryptjs. State is synced to the client via `src/hoc/app-loader.tsx` on app load.

---

## What not to do

- Do not add API routes for mutations — use Server Actions
- Do not use `window.location.reload()` to refresh UI — update the store instead
- Do not write styles directly in `sx` if it is a system-wide style — move it to the theme
- Do not create new Prisma clients — use `src/lib/prisma.ts`
