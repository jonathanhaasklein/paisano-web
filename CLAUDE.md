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
