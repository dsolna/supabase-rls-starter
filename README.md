# Supabase RLS Starter

A small Next.js App Router starter that pairs Supabase Auth with row level security (RLS) for per-user notes.

## Why

Most Supabase demos either skip security or hand-wave it in the docs. This starter keeps the schema, the RLS policies, and the server-side client in one place so you can clone it, push the migration, and verify that every user only sees their own rows.

Prerequisites:

- Node.js 20 or newer
- A Supabase project (hosted) or the Supabase CLI with Docker for a local stack
- Email/password auth enabled in your Supabase project

Deploy button placeholder:

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_GITHUB_USER/supabase-rls-starter)

Replace `YOUR_GITHUB_USER` after publishing your own copy of the template.

## Install

```bash
git clone https://github.com/dsolna/supabase-rls-starter.git
cd supabase-rls-starter
npm install
cp .env.example .env.local
```

Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`. Both values come from your Supabase project settings under API.

Apply the migration with the Supabase CLI:

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

For a local stack, run `supabase start` and then `supabase db reset`.

## Usage

1. Create a user in the Supabase dashboard under Authentication, or turn off email confirmation and add a sign-up route later.
2. Run `npm run dev` and open http://localhost:3000.
3. Sign in with the user's email and password.
4. Add a note, then confirm in the Supabase SQL editor that `select * from public.notes` only returns rows for the signed-in user when queried with the anon key.

The browser never talks to the `notes` table directly. Server Actions use the cookie-backed Supabase client, and the RLS policies enforce `auth.uid() = user_id` for select, insert, update, and delete.

## Layout

```text
src/app/page.tsx             Server-rendered login and notes page
src/app/actions.ts           Server Actions for sign-in and note CRUD
src/lib/supabase.ts          Cookie-based Supabase server client
supabase/migrations/         0001_notes.sql: table, RLS policies, and index
package.json                 Next.js, React, and Supabase dependencies
.env.example                 Required environment variables
```

## License

MIT
