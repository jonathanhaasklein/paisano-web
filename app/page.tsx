import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const articles = await prisma.article.findMany({
    where: { draft: false },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-10 px-6 py-16">
      <header>
        <h1 className="text-2xl font-semibold">Paisano Web</h1>
        <p className="mt-1 text-black/60">Portafolio y blog.</p>
      </header>

      {articles.length === 0 ? (
        <p className="text-black/60">Todavía no hay artículos publicados.</p>
      ) : (
        <ul className="flex flex-col gap-8">
          {articles.map((article) => (
            <li key={article.id}>
              <Link href={`/${article.slug}`} className="group block">
                {article.coverImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={article.coverImage}
                    alt=""
                    className="mb-3 aspect-[2/1] w-full rounded-lg object-cover"
                  />
                )}
                <h2 className="text-lg font-medium group-hover:underline">
                  {article.title}
                </h2>
                {article.publishedAt && (
                  <time
                    dateTime={article.publishedAt.toISOString()}
                    className="text-sm text-black/50"
                  >
                    {new Intl.DateTimeFormat("es", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }).format(article.publishedAt)}
                  </time>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
