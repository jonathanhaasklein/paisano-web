import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Reveal } from "@/components/reveal";
import { PantoneChip } from "@/components/pantone-chip";

export const dynamic = "force-dynamic";

export default async function Home() {
  const articles = await prisma.article.findMany({
    where: { draft: false },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-20 md:px-12">
      <header className="mb-24 md:mb-32">
        <div className="mb-6 flex items-center gap-3">
          <span className="registration-mark text-ink/40" aria-hidden />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50">
            Portafolio &amp; blog — 2026
          </span>
        </div>
        <h1 className="max-w-2xl font-display text-5xl italic leading-[1.1] tracking-[-0.02em] text-ink md:text-7xl">
          Diseño y desarrollo con criterio propio.
        </h1>
        <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-ink/70">
          Construyo productos digitales para clientes que valoran el detalle
          tanto como el resultado.
        </p>
        <div className="mt-8 flex gap-4">
          <PantoneChip color="orange" code="811 C" />
          <PantoneChip color="blue" code="Proceso Azul" />
        </div>
      </header>

      <section>
        <div className="mb-12 flex items-center justify-between border-b border-ink/15 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50">
            Artículos
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/50">
            {articles.length.toString().padStart(2, "0")}
          </span>
        </div>

        {articles.length === 0 ? (
          <p className="font-sans text-ink/60">Todavía no hay artículos publicados.</p>
        ) : (
          <ul className="flex flex-col">
            {articles.map((article, i) => (
              <Reveal key={article.id}>
                <li className="group border-b border-ink/15 py-10 first:pt-0">
                  <Link
                    href={`/${article.slug}`}
                    className="grid grid-cols-1 items-center gap-6 md:grid-cols-[60px_1fr_280px]"
                  >
                    <span className="font-mono text-xs text-ink/40">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>

                    <div>
                      <h2 className="inline font-display text-2xl italic leading-snug text-ink bg-[linear-gradient(transparent_92%,var(--accent-orange)_92%)] bg-no-repeat [background-size:0%_100%] transition-[background-size] duration-300 ease-out group-hover:[background-size:100%_100%] md:text-3xl">
                        {article.title}
                      </h2>
                      {article.publishedAt && (
                        <time
                          dateTime={article.publishedAt.toISOString()}
                          className="mt-2 block font-mono text-[11px] uppercase tracking-[0.1em] text-ink/45"
                        >
                          {new Intl.DateTimeFormat("es", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }).format(article.publishedAt)}
                        </time>
                      )}
                    </div>

                    {article.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={article.coverImage}
                        alt=""
                        className="aspect-[4/3] w-full rounded-sm object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="aspect-[4/3] w-full rounded-sm border border-ink/15" />
                    )}
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
