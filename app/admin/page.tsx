import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "./sign-out-button";
import { DeleteArticleButton } from "./delete-article-button";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const articles = await prisma.article.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <main className="flex flex-1 flex-col gap-6 p-8 max-w-3xl">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Artículos</h1>
        <div className="flex gap-2">
          <Link href="/admin/new">
            <Button>Nuevo artículo</Button>
          </Link>
          <SignOutButton />
        </div>
      </div>

      {articles.length === 0 ? (
        <p className="text-sm text-black/60">Todavía no hay artículos.</p>
      ) : (
        <ul className="divide-y divide-black/10">
          {articles.map((article) => (
            <li key={article.id} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">{article.title}</p>
                <p className="text-sm text-black/50">
                  {article.draft ? "Borrador" : "Publicado"} · /{article.slug}
                </p>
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
