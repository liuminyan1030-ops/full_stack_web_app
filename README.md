# IMR Movie Portal

CPRG 306 Assignment 3 — Full-Stack Web Applications  
Team: MYI Studio (Minyan Liu, Iris Dunbar, Hoang Yen Nguyen)

Internet Movies Rental Company (IMR) movie database: guests can browse movies; admins can add, edit, and delete with Supabase.

## Pages

- `/` — movie list (edit/delete when logged in)
- `/login` — admin login
- `/add` — add a movie (admin only)

Navbar links are static: Movies, Login. After login, an Add movie button on the list page opens `/add`.

## Folder structure

```
app/
  layout.tsx              Navbar + page + Footer
  page.tsx                Home — renders MoviePortal
  login/page.tsx          Admin login
  add/page.tsx            Add movie (uses MovieForm)
components/
  Navbar.tsx              Static navbar
  Footer.tsx              Company / contact
  MoviePortal.tsx         Parent: load movies, edit, delete
  MovieList.tsx           TODO — Yen
  MovieCard.tsx           TODO — Yen
  MovieForm.tsx           TODO — Iris
lib/
  supabase.ts             Database client
  types.ts                Movie type (camelCase for the page)
  movieRow.ts             Convert to/from release_year
  validateMovie.ts        Title / actors / year checks
```

## Suggested work split

- **Minyan** — layout, Navbar, Footer, MoviePortal, `/login`, `/add`, Supabase, deploy (Vercel)
- **Yen** — `MovieCard.tsx`, `MovieList.tsx`
- **Iris** — `MovieForm.tsx`

Yen and Iris: keep the prop types already in those three files. Fill in the UI. Do not fetch from Supabase in the child components — the parent already does that.

## How to run

```bash
npm install
```

Copy `.env.example` to `.env.local` and add:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (Dashboard publishable / anon key — not the secret key)

```bash
npm run dev
```

Also add the same two keys in the Vercel project settings before deploying.

## Demo admin (for the teacher)

Create one Auth user in Supabase and put the email/password here before submit:

- Email:
- Password:

## Submit

- GitHub repository link
- Deployed website link
- One submission per group
