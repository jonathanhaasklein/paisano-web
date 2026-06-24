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

## Secrets containing `$` (bcrypt/argon2 hashes): base64-encode, don't escape

Both Next.js's `.env` loader (dotenv-expand) AND the Vercel CLI's
`vercel env add` perform `$VAR`-style expansion on raw values. A bcrypt
hash like `$2b$12$DNReC...` gets silently mangled either way — `$2b`,
`$12`, `$DNReC` get treated as undefined variable references and
stripped — breaking login with no useful error (just a generic
`CredentialsSignin`). Escaping with `\$` fixes the `.env` side but
does NOT fix Vercel CLI's expansion (confirmed by direct testing:
piping, `--value`, file redirection — all mangle it the same way).

The robust fix: never put `$` in an env var's literal value. We store
`ADMIN_PASSWORD_HASH_B64` (the bcrypt hash, base64-encoded) instead of
the raw hash, and decode it at runtime in `lib/auth.ts`. Generate it
with `Buffer.from(hash, 'utf8').toString('base64')`. Apply the same
pattern to any future secret that might contain `$`.
