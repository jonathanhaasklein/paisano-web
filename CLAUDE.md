@AGENTS.md

## Runtime note: Node, not Bun, for the dev/build/start scripts

`bun add`/`bun install` is fine for package management, but `bun run dev`
executes `next` under Bun's own JS runtime, and Bun cannot `dlopen` the
native `better-sqlite3` binding used by `@prisma/adapter-better-sqlite3`
(local dev datasource — see `lib/prisma.ts` and `prisma/schema.prisma`).
`package.json` scripts (`dev`, `build`, `start`, `db:smoke`) explicitly
prefix the command with `node` so this works regardless of whether you
invoke them via `bun run <script>` or `npm run <script>`. Don't drop the
`node` prefix when editing these scripts.

Before deploying to Vercel: switch `prisma/schema.prisma` to
`provider = "postgresql"` and swap the adapter in `lib/prisma.ts` to
`@prisma/adapter-pg`, pointed at a real Postgres instance (Vercel
Postgres/Neon). Vercel's filesystem is ephemeral, so sqlite would lose
data between deploys/cold starts.

## .env gotcha: escape `$` in bcrypt hashes

Next.js expands `$VAR`-style references inside `.env` (dotenv-expand).
A bcrypt hash like `$2b$12$DNReC...` gets silently mangled — `$2b`,
`$12`, `$DNReC` get treated as undefined variable references and
stripped, truncating the hash and breaking login with no useful error
(NextAuth just returns a generic `CredentialsSignin`). Always escape
literal `$` as `\$` for any secret stored in `.env` that might contain
one (bcrypt/argon2 hashes, some API keys). See `ADMIN_PASSWORD_HASH`
in `.env` for the working escaped form.
