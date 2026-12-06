# School Admin

School administration application for academic sessions, students, fee demand, payments and reports.

Production target: https://schools.isatish.in

## Stack

- Next.js 16 App Router + TypeScript
- Material UI
- Neon PostgreSQL
- Drizzle ORM
- TanStack Query
- Zod
- Vercel

## Local setup

1. Install Node.js 22 or later.
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL` to a Neon PostgreSQL connection string.
4. Install dependencies with `npm install`.
5. Run `npm run dev`.

## Database

Generate migrations with `npm run db:generate` and apply them with `npm run db:migrate`.

Never expose `DATABASE_URL` in a `NEXT_PUBLIC_*` variable. Keep credentials in Vercel server-side environment variables.

## Repository workflow

This application lives in `/school-admin` and is developed on `feature/school-admin`. The existing bill generator at the repository root must remain unchanged.

## Current status

Initial frontend and academic schema scaffold. Database connectivity, authentication, CRUD, import workflows and bill-generator integration are not yet implemented.
