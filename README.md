# Recipe App

A tutorial project — a full CRUD application for managing recipes and ingredients, built on a modern Next.js stack.

The goal is to demonstrate how to wire together the typical tools of a real production project: authentication, database, forms, UI library, and global state.

---

## Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16 |
| UI | React | 19 |
| Language | TypeScript | 5 |
| UI Components | MUI (Material UI) | 9 |
| Styling | Emotion + Tailwind CSS | 11 / 4 |
| ORM | Prisma | 7 |
| Database | PostgreSQL (via Prisma Accelerate) | — |
| Auth | NextAuth.js | v5 beta |
| Global State | Zustand | 5 |
| Forms | React Hook Form + Zod | 7 / 4 |
| Hashing | bcryptjs | — |

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # protected pages (ingredients, recipes)
│   ├── (public)/        # public pages (home, about)
│   ├── api/auth/        # NextAuth route handler
│   └── error/           # error page
├── actions/             # Server Actions (CRUD operations)
├── components/          # UI components
│   ├── UI/              # header, footer, navigation
│   └── modal/           # modal wrapper
├── forms/               # forms (login, register, ingredient, recipe)
├── store/               # Zustand stores (auth, ingredient, recipe)
├── lib/                 # Prisma client
├── auth/                # NextAuth config
├── shema/               # Zod validation schemas
└── theme.ts             # MUI theme
```

---

## Key Patterns

### Server Actions instead of API routes
All mutations (create/update/delete) are implemented via Server Actions in `src/actions/` — no separate API endpoints.

### Optimistic UI via Zustand
After a Server Action, data is updated locally in the Zustand store without a full page reload.

### Async components + Skeleton
Lists (`ingredient-list-async`, `recipe-list-async`) are async Server Components wrapped in Suspense. A Skeleton is rendered while data is loading.

### Authentication
NextAuth v5 with Prisma Adapter and credentials provider. Auth state is synced to the client-side Zustand store via the `app-loader.tsx` HOC.

---

## Getting Started

```bash
npm install
npm run dev
```

Required environment variables: `DATABASE_URL`, `AUTH_SECRET` (in `.env` file).
