# Paisano Web

Portafolio y blog con panel de administrador propio.

**Producción:** https://paisano-web-rust.vercel.app

## Stack

- Next.js 16 (App Router) + Tailwind v4
- Postgres (Neon) vía Prisma + `@prisma/adapter-pg`
- NextAuth (login de un solo usuario) para `/admin`
- Tiptap para el editor de artículos
- Vercel Blob para imágenes de portada

## Desarrollo local

```bash
bun install
bun run dev
```

Necesitas un `.env` con `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH_B64`,
`NEXTAUTH_SECRET` y `NEXTAUTH_URL`. Ver `CLAUDE.md` para detalles y gotchas
conocidos (especialmente el de secretos con `$`).

## Deploy

Conectado a Vercel con auto-deploy en cada push a `main`.
