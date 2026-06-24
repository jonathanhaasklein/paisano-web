import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "./sign-out-button";
import { DeleteArticleButton } from "./delete-article-button";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const articles = await prisma.article.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-12">
      <div className="flex items-center justify-between border-b border-ink/15 pb-6">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <span className="registration-mark text-ink/40" aria-hidden />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
              Sala de redacción
            </span>
          </div>
          <h1 className="font-display text-2xl italic text-ink">Artículos</h1>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/new">
            <Button>Nuevo artículo</Button>
          </Link>
          <SignOutButton />
        </div>
      </div>

      {articles.length === 0 ? (
        <p className="font-sans text-sm text-ink/60">Todavía no hay artículos.</p>
      ) : (
        <ul className="divide-y divide-ink/15">
          {articles.map((article, i) => (
            <li key={article.id} className="flex items-center justify-between py-4">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-ink/40">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <div>
                  <p className="font-display italic text-lg text-ink">{article.title}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink/50">
                    {article.draft ? "Borrador" : "Publicado"} · /{article.slug}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/admin/${article.id}`}>
                  <Button variant="secondary">Editar</Button>
                </Link>
                <DeleteArticleButton id={article.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
