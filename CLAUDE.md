@AGENTS.md

## Database: Postgres (Neon) via @prisma/adapter-pg, everywhere

Local dev and production both use the same Neon Postgres instance (see
`DATABASE_URL` in `.env`). We started with a local sqlite-via-
better-sqlite3 setup, but Bun can't `dlopen` better-sqlite3's native
binding — that's gone now in favor of `@prisma/adapter-pg`, which is
pure JS/TCP and works fine under Bun. No more forcing `node` for the
`dev`/`build`/`start` scripts; plain `bun run dev` works.

## SEO: set NEXT_PUBLIC_SITE_URL at deploy time

`lib/site.ts` exports `SITE_URL`, used by `metadataBase`, `app/sitemap.ts`,
and `app/robots.ts`. It falls back to `http://localhost:3000` for local
dev. Before/at deploy (task #8), set `NEXT_PUBLIC_SITE_URL` to the real
production URL (Vercel `*.vercel.app` URL or custom domain) — otherwise
the sitemap and Open Graph tags will advertise localhost.

## .env gotcha: escape `$` in bcrypt hashes

Next.js expands `$VAR`-style references inside `.env` (dotenv-expand).
A bcrypt hash like `$2b$12$DNReC...` gets silently mangled — `$2b`,
`$12`, `$DNReC` get treated as undefined variable references and
stripped, truncating the hash and breaking login with no useful error
(NextAuth just returns a generic `CredentialsSignin`). Always escape
literal `$` as `\$` for any secret stored in `.env` that might contain
one (bcrypt/argon2 hashes, some API keys). See `ADMIN_PASSWORD_HASH`
in `.env` for the working escaped form.
